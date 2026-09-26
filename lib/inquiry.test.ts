import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { inquiryResultHeading, validateInquiry } from "./inquiry";
import { categories, inquiryNotConfiguredMessage, rotationCropCount } from "./site";

const valid = {
  name: "Amina Cole",
  business: "Harbor Kitchen",
  email: "amina@harbor.example",
  phone: "(754) 555-0100",
  buyerType: "restaurant",
  crops: "Callaloo and scotch bonnet",
  volume: "10 cases a week",
  area: "Broward",
  message: "Standing order for the dinner menu.",
  hpConfirm: "",
};

describe("validateInquiry", () => {
  it("accepts a complete wholesale inquiry", () => {
    const result = validateInquiry(valid);
    assert.equal(result.ok, true);
    if (result.ok && !result.honeypot) {
      assert.equal(result.inquiry.business, "Harbor Kitchen");
      assert.equal(result.inquiry.buyerType, "restaurant");
    }
  });

  it("trims surrounding space", () => {
    const result = validateInquiry({ ...valid, name: "  Amina Cole  " });
    assert.equal(result.ok, true);
    if (result.ok && !result.honeypot) {
      assert.equal(result.inquiry.name, "Amina Cole");
    }
  });

  it("rejects a missing business and a bad email", () => {
    const result = validateInquiry({ ...valid, business: " ", email: "not-an-email" });
    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.match(result.errors.business ?? "", /business name/);
      assert.match(result.errors.email ?? "", /email/);
    }
  });

  it("rejects an unknown buyer type", () => {
    const result = validateInquiry({ ...valid, buyerType: "retail-shopper" });
    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.match(result.errors.buyerType ?? "", /buyer/);
    }
  });

  it("treats a filled honeypot as accepted and unread", () => {
    const result = validateInquiry({ ...valid, hpConfirm: "https://spam.example" });
    assert.deepEqual(result, { ok: true, honeypot: true });
  });
});

describe("inquiryResultHeading", () => {
  it("does not title an unsent inquiry as accepted", () => {
    assert.equal(inquiryResultHeading("not_configured").toLowerCase().includes("accepted"), false);
    assert.equal(inquiryResultHeading("ignored").toLowerCase().includes("accepted"), false);
    assert.match(inquiryResultHeading("not_configured"), /not emailed/i);
    assert.match(inquiryResultHeading("ignored"), /not emailed/i);
  });
});

describe("inquiryNotConfiguredMessage", () => {
  it("does not say an unsent inquiry was accepted by the desk", () => {
    assert.equal(inquiryNotConfiguredMessage.toLowerCase().includes("accepted"), false);
    assert.match(inquiryNotConfiguredMessage, /validated and logged/i);
    assert.match(inquiryNotConfiguredMessage, /not configured/i);
    assert.match(inquiryNotConfiguredMessage, /sit only in a log/i);
  });
});

describe("crop rotation", () => {
  it("lists only the published crops and does not carry prices", () => {
    const names = categories.flatMap((category) => category.crops);
    assert.deepEqual(names, [
      "Callaloo",
      "Lalo",
      "Pak choi",
      "Cabbage",
      "Pak choi",
      "Cassava (yuca)",
      "Carrot",
      "Beetroot",
      "Scotch bonnet pepper",
      "Okra",
      "Calabaza",
      "Sweet corn",
      "Papaya",
      "Banana",
      "Avocado",
    ]);
    assert.equal(rotationCropCount(), 14);
    for (const category of categories) {
      assert.equal("price" in category, false);
      assert.equal("sku" in category, false);
    }
  });
});
