import { buildPublicCatalog } from "../../../lib/public-catalog";
import { jsonWithCache } from "../../../lib/http-cache";

export const dynamic = "force-static";

export function GET() {
  return jsonWithCache(buildPublicCatalog(), 300, 86_400);
}
