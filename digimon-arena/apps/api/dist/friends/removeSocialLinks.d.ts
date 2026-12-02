import type { Queryable } from "#api/db/migrator";
type RemoveSocialLinksParams = {
    db: Queryable;
    accountId: string;
    otherId: string;
};
export declare function removeSocialLinks({ db, accountId, otherId }: RemoveSocialLinksParams): Promise<void>;
export {};
//# sourceMappingURL=removeSocialLinks.d.ts.map