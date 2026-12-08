import { BadGatewayException, BadRequestException, Injectable, ServiceUnavailableException } from "@nestjs/common";
import { createHash, randomBytes } from "node:crypto";
import { User } from "prisma/generated/prisma/client";
import { PrismaService } from "prisma/prisma.service";
import { VercelRepository } from "./Repositories/vercel.repository";






@Injectable()
export class vercelService {
    constructor(private readonly vercelRepo:VercelRepository){}

    async connectVercel(user:User){
        const slug = process.env.VERCEL_INTEGRATION_SLUG

        if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
            throw new ServiceUnavailableException(
                "Vercel integration slug is missing or invalid",
            );
        }

        const state = randomBytes(32).toString("hex");
        const stateHash = createHash("sha256").update(state).digest("hex");

        await this.vercelRepo.create({
                stateHash,
                user: {
                    connect:{id:user.id}
                },
                expiresAt: new Date(Date.now() + 10 * 60 * 1000),
        });

        const url = new URL(`https://vercel.com/integrations/${slug}/new`);
        url.searchParams.set("state", state);

        return { url: url.toString() };
    }

    async finishConnection(userId: string, code: unknown, state: unknown) {
    if (
        typeof code !== "string" || !code.trim() || code.length > 1024 ||
        typeof state !== "string" || !/^[a-f0-9]{64}$/.test(state)
    ) {
        throw new BadRequestException("Invalid Vercel callback");
    }

    const clientId = process.env.VERCEL_CLIENT_ID;
    const clientSecret = process.env.VERCEL_CLIENT_SECRET;
    const redirectUri = process.env.VERCEL_REDIRECT_URI;

    if (!clientId || !clientSecret || !redirectUri) {
        throw new ServiceUnavailableException("Vercel OAuth is not configured");
    }

    const stateHash = createHash("sha256").update(state).digest("hex");

    if (!(await this.vercelRepo.consumeState(stateHash, userId))) {
        throw new BadRequestException("Connection expired or invalid. Start again.");
    }

    let response: Response;
    try {
        response = await fetch("https://api.vercel.com/v2/oauth/access_token", {
            method: "POST",
            body: new URLSearchParams({
                client_id: clientId,
                client_secret: clientSecret,
                redirect_uri: redirectUri,
                code,
            }),
            redirect: "error",
            signal: AbortSignal.timeout(5_000),
        });
    } catch {
        throw new BadGatewayException("Could not reach Vercel. Start again.");
    }

    if (!response.ok) {
        throw new BadGatewayException("Vercel rejected the connection. Start again.");
    }

    const grant = await response.json().catch(() => null);
    const installationId = grant?.installation_id;
    const teamId = typeof grant?.team_id === "string" ? grant.team_id : null;

    if (typeof installationId !== "string" || !installationId.startsWith("icfg_")) {
        throw new BadGatewayException("Vercel did not return an installation ID");
    }

    await this.vercelRepo.saveInstallation(installationId, userId, teamId);

    return { connected: true };
}
}