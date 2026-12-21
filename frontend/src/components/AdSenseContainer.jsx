import React, { useEffect } from "react";

const PLACEHOLDER_SLOTS = new Set([
  "",
  "0000000000",
  "1111111111",
  "2222222222",
  "3333333333",
  "3333333334",
  "3333333335",
  "3333333336",
  "3333333337",
  "4444444444",
  "4444444445",
  "4444444446",
  "4444444447",
  "4444444448",
  "5555555555",
  "5555555556",
  "5555555557",
  "6666666661",
  "6666666662",
  "7777777771",
  "7777777772",
  "8888888881"
]);

/**
 * Renders a live Google AdSense unit only when a real configured ad slot ID is provided.
 * Never renders fake advertisement placeholders or misleading UI boxes.
 * When using Auto Ads only, the AdSense script in index.html handles placement automatically.
 */
export default function AdSenseContainer({
  slot = "",
  client = "ca-pub-1457228385023297",
  format = "auto",
  responsive = true,
  type = "infeed"
}) {
  const hasRealSlot = Boolean(slot && !PLACEHOLDER_SLOTS.has(String(slot)));

  useEffect(() => {
    if (!hasRealSlot) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense script blocked or not yet loaded
    }
  }, [hasRealSlot, slot]);

  if (!hasRealSlot) {
    return null;
  }

  return (
    <div className={`adsense-live ad-type-${type}`}>
      <ins
        className="adsbygoogle"
        style={{ display: "block", textAlign: "center" }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={responsive ? "true" : "false"}
      />
    </div>
  );
}
