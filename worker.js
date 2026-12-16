import { onRequestPost as registerReferral } from "./functions/api/referral/register.js";
import { onRequestGet as getReferralStats } from "./functions/api/referral/stats.js";
import { onRequestPost as recordReferralOrder } from "./functions/api/referral/order.js";

const jsonMethodNotAllowed = () =>
  Response.json({ success: false, error: "Method not allowed" }, { status: 405 });

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    if (pathname === "/api/referral/register") {
      return request.method === "POST"
        ? registerReferral({ request, env })
        : jsonMethodNotAllowed();
    }

    if (pathname === "/api/referral/stats") {
      return request.method === "GET"
        ? getReferralStats({ request, env })
        : jsonMethodNotAllowed();
    }

    if (pathname === "/api/referral/order") {
      return request.method === "POST"
        ? recordReferralOrder({ request, env })
        : jsonMethodNotAllowed();
    }

    return env.ASSETS.fetch(request);
  },
};
