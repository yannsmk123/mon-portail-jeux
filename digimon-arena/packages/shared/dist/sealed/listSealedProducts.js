import { boosterProducts } from "#shared/packOpening/boosterProducts";
import { isSealedProductAvailable } from "#shared/sealed/isSealedProductAvailable";
export function listSealedProducts({ asOf } = {}) {
    return boosterProducts.filter((product) => isSealedProductAvailable({ product, asOf }));
}
//# sourceMappingURL=listSealedProducts.js.map