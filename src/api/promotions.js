import { getDrugs, getTags } from "./drugs";
import { getPharmacies, getStocks } from "./pharmacies";

const PROMOTION_TAG_WORDS = [
  "aksiya",
  "aksiyalar",
  "chegirma",
  "chegirmalar",
  "promo",
  "sale",
  "discount",
];

const toArray = (value) => (Array.isArray(value) ? value : []);
const normalize = (value) => String(value ?? "").trim().toLowerCase();

const hasPromotionTag = (tag) => {
  const text = [tag?.name, tag?.slug].map(normalize).filter(Boolean).join(" ");
  return PROMOTION_TAG_WORDS.some((word) => text.includes(word));
};

export async function getPromotionData() {
  const [drugs, tags, stocks, pharmacies] = await Promise.all([
    getDrugs(),
    getTags(),
    getStocks(),
    getPharmacies(),
  ]);

  const drugList = toArray(drugs);
  const promotionTagIds = new Set(
    toArray(tags)
      .filter(hasPromotionTag)
      .map((tag) => tag.id)
      .filter((id) => id !== undefined && id !== null)
  );

  const candidates = drugList.filter((drug) =>
    toArray(drug.tags).some((tag) => promotionTagIds.has(tag?.id) || hasPromotionTag(tag))
  );

  const stockList = toArray(stocks);
  const pharmacyList = toArray(pharmacies);
  const pharmacyById = new Map(pharmacyList.map((pharmacy) => [pharmacy.id, pharmacy]));
  const lowestStockByDrug = new Map();

  stockList.forEach((stock) => {
    const current = lowestStockByDrug.get(stock.drug);
    if (!current || Number(stock.price) < Number(current.price)) {
      lowestStockByDrug.set(stock.drug, stock);
    }
  });

  return candidates.map((drug) => {
    const stock = lowestStockByDrug.get(drug.id);
    return {
      drug,
      stock: stock || null,
      pharmacy: stock ? pharmacyById.get(stock.pharmacy) || null : null,
    };
  });
}
