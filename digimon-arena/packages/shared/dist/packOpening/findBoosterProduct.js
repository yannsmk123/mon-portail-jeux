import { boosterProducts } from "#shared/packOpening/boosterProducts";
export function findBoosterProduct(value) {
    if (typeof value !== "string") {
        return undefined;
    }
    return boosterProducts.find((product) => product.value === value);
}
//# sourceMappingURL=findBoosterProduct.js.map