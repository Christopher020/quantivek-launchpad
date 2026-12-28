import { GraduationCap, Pill, Ship, Stethoscope, WashingMachine, type LucideIcon } from "lucide-react";
import { whatsappLink } from "./packages";

// Facts about QVEK used on the homepage and /qvek. Say only what the product does today.
export const QVEK_URL = "https://enterprise.quantivek.com";
export const qvekWhatsApp = (kind?: string) =>
  whatsappLink(`Hi Quantivek. I'd like to see QVEK for my ${kind ? kind.toLowerCase() : "business"}.`);

export type QvekKind = { id: string; label: string; icon: LucideIcon; before: string; after: string; gets: string[]; screen: string; alt: string };

export const QVEK_KINDS: QvekKind[] = [
  {
    id: "laundry", label: "Laundry", icon: WashingMachine,
    before: "A shirt goes missing, and the cash doesn't match the booklet.",
    after: "Every piece gets a tag, and every payment carries the name of whoever took it.",
    gets: ["Late, uncollected and unpaid lists", "Receipts sent from your WhatsApp"],
    screen: "/qvek/takings.webp", alt: "QVEK Takings screen: money received today by payment method and by staff member",
  },
  {
    id: "pharmacy", label: "Pharmacy or shop", icon: Pill,
    before: "You find out something expired, or ran out, when a customer asks for it.",
    after: "Stock goes down with every sale, with a warning before items run low or expire.",
    gets: ["The oldest batch is sold first", "Expired stock can't be sold"],
    screen: "/qvek/stock.webp", alt: "QVEK Stock screen: medicines with how many are left and which expire soon",
  },
  {
    id: "school", label: "School", icon: GraduationCap,
    before: "Nobody can say which parents still owe, and report cards take days.",
    after: "Fees sit on each child's bill, and scores turn into report cards on their own.",
    gets: ["Daily attendance by class", "Bills and results shared by WhatsApp link"],
    screen: "/qvek/attendance.webp", alt: "QVEK Attendance screen: a class list with Present, Late and Absent buttons",
  },
  {
    id: "clinic", label: "Clinic", icon: Stethoscope,
    before: "A patient's card is lost, and the whole front desk can read what's in it.",
    after: "Each patient has a numbered file, and only staff you allow can open the clinical notes.",
    gets: ["Visits from check-in to billing", "Drug stock with expiry dates"],
    screen: "/qvek/visit.webp", alt: "QVEK visit screen for a sample patient, showing the steps of the visit and the bill",
  },
  {
    id: "logistics", label: "Logistics or importation", icon: Ship,
    before: "Forty customers call to ask where one container is.",
    after: "Move the whole container in one go, and each customer follows their own link.",
    gets: ["Charges by kilo or CBM", "Costs and profit on every trip or shipment"],
    screen: "/qvek/tracking.webp", alt: "QVEK tracking page a customer sees: a shipment marked Shipped, with the steps still to come",
  },
];

export const QVEK_GROUPS: [string, string[]][] = [
  ["Service shops", ["Laundry", "Tailoring", "Phone & laptop repair", "Mechanic workshop", "Salon & spa", "Printing", "Other service shops"]],
  ["Shops & food", ["Shop & supermarket", "Pharmacy", "Wholesale", "Restaurant", "Catering & events"]],
  ["Logistics", ["Dispatch & courier", "Haulage", "Freight & importation"]],
  ["Health & education", ["Clinic", "Laboratory", "School"]],
  ["Projects & offices", ["Agency & consulting", "Construction", "Something else"]],
];
