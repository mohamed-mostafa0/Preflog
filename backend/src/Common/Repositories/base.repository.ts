export interface RepositoryDelegate<
    TEntity,
    TCreate,
    TUpdate,
    TWhereUnique,
    TWhere
> {
    create(args: {
        data: TCreate;
    }): Promise<TEntity>;

    findUnique(args: {
        where: TWhereUnique;
    }): Promise<TEntity | null>;

    findMany(args: {
        where?: TWhere;
    }): Promise<TEntity[]>;

    update(args: {
        where: TWhereUnique;
        data: TUpdate;
    }): Promise<TEntity>;

    delete(args: {
        where: TWhereUnique;
    }): Promise<TEntity>;
}

export abstract class BaseRepository<
    TEntity,
    TCreate,
    TUpdate,
    TWhereUnique,
    TWhere
> {
    constructor(
        protected readonly model: RepositoryDelegate<
            TEntity,
            TCreate,
            TUpdate,
            TWhereUnique,
            TWhere
        >
    ) {}

    async create(data: TCreate): Promise<TEntity> {
        return this.model.create({ data });
    }

    async findUnique(
        where: TWhereUnique
    ): Promise<TEntity | null> {
        return this.model.findUnique({ where });
    }

    async findMany(
        where?: TWhere
    ): Promise<TEntity[]> {
        return this.model.findMany({ where });
    }

    async update(
        where: TWhereUnique,
        data: TUpdate
    ): Promise<TEntity> {
        return this.model.update({ where, data });
    }

    async delete(
        where: TWhereUnique
    ): Promise<TEntity> {
        return this.model.delete({ where });
    }
}