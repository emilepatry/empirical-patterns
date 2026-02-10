import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getFlows } from "@/lib/data";

export const metadata: Metadata = {
  title: "Placement Rules — Empirical Patterns",
  description:
    "Reference guide for placing examples into the correct UI flow. Each rule clarifies what belongs in a flow and what should be filed elsewhere.",
};

/**
 * Static placement-rule data extracted from the taxonomy document.
 * Each entry maps a flow ID to guidance on when an example fits that flow
 * versus when a different flow is the better home.
 */
const PLACEMENT_RULES: {
  flowId: string;
  putHereWhen: string;
  notHereWhen: string;
}[] = [
  {
    flowId: "FLOW-01",
    putHereWhen:
      "Signing in/out, choosing login method (email/phone/SSO), session start/end, \u201Cstay signed in,\u201D account switching, sign-out across devices",
    notHereWhen:
      "MFA/recovery setup (FLOW-02); identity/age/role verification gates (FLOW-03)",
  },
  {
    flowId: "FLOW-02",
    putHereWhen:
      "MFA/passkeys, recovery methods, trusted devices, login alerts, security controls tied to identity",
    notHereWhen:
      "Reviewing activity/logs and taking corrective actions after events (FLOW-24); verification gates before proceeding (FLOW-03)",
  },
  {
    flowId: "FLOW-03",
    putHereWhen:
      "Age/region gates, identity verification, role verification, eligibility checks required before access",
    notHereWhen:
      "Device/app permission prompts (FLOW-10); purchase verification/disputes as post-purchase support (FLOW-23)",
  },
  {
    flowId: "FLOW-04",
    putHereWhen:
      "Central settings navigation/IA, settings home, entry points and organization across privacy/security/notifications/preferences",
    notHereWhen:
      "Dedicated privacy center (FLOW-08); communications preferences screens (FLOW-07); permissions management UI (FLOW-10)",
  },
  {
    flowId: "FLOW-05",
    putHereWhen:
      "Editing/viewing profile/contact details (name, email/phone, address), validation steps, visibility of profile fields",
    notHereWhen:
      "Personalization preferences (FLOW-06); contactability rules in messaging context (FLOW-15); sharing access to content/resources (FLOW-11)",
  },
  {
    flowId: "FLOW-06",
    putHereWhen:
      "Controls that tailor the experience (recommendations inputs, personalization toggles), explanations of how personalization works",
    notHereWhen:
      "Privacy hub/consent hub (FLOW-08); discoverability controls (FLOW-17); communications preferences (FLOW-07)",
  },
  {
    flowId: "FLOW-07",
    putHereWhen:
      "Email/SMS/push preferences, marketing opt-in/out, unsubscribe routes, frequency/categories/channels",
    notHereWhen:
      "In-app messaging (FLOW-15); group/community participation controls (FLOW-16)",
  },
  {
    flowId: "FLOW-08",
    putHereWhen:
      "Dedicated privacy center/dashboard, tracking/consent/data-use preferences managed over time",
    notHereWhen:
      "General settings home/IA (FLOW-04); OS/app permissions surface (FLOW-10)",
  },
  {
    flowId: "FLOW-09",
    putHereWhen:
      "Multi-profile/shared device experiences: switching profiles, guest mode, household/shared terminal patterns, separation and session clearing",
    notHereWhen:
      "\u201CPublic shared terminal\u201D as a device category alone (still tag by the user job); permissions gating (FLOW-10)",
  },
  {
    flowId: "FLOW-10",
    putHereWhen:
      "Requesting/explaining/granting/denying/revisiting permissions (OS capabilities or in-app permissions), \u201Cgo to settings\u201D paths",
    notHereWhen:
      "Media capture/upload itself (FLOW-19); location feature journey itself (FLOW-20); OAuth third-party authorization (FLOW-12)",
  },
  {
    flowId: "FLOW-11",
    putHereWhen:
      "Audience selection, roles, link sharing, granting/revoking access, unshare confirmations",
    notHereWhen:
      "Publishing workflow where audience is part of posting/editing/publishing (FLOW-13); OAuth third-party authorization (FLOW-12)",
  },
  {
    flowId: "FLOW-12",
    putHereWhen:
      "Connecting integrations/third-party services (OAuth scopes), review/change permissions, revoke/disconnect",
    notHereWhen:
      "File/content import/export where OAuth is not central (FLOW-14); OS permissions (FLOW-10)",
  },
  {
    flowId: "FLOW-13",
    putHereWhen:
      "Create/edit/publish/manage content where audience/visibility decisions are part of the publishing job",
    notHereWhen:
      "Sharing/access controls outside the publish job (FLOW-11); group membership governance (FLOW-16)",
  },
  {
    flowId: "FLOW-14",
    putHereWhen:
      "Moving content/artifacts/data in/out as part of content work (imports/exports/transfers), formats, destinations, confirmations",
    notHereWhen:
      "Rights-based exports (\u201CDownload your information\u201D/portability) (FLOW-26); OAuth-driven transfers (FLOW-12); capture from device (FLOW-19); blocked by permissions (FLOW-10)",
  },
  {
    flowId: "FLOW-15",
    putHereWhen:
      "DMs, invites, follow/connect/contact flows, plus controls for who can contact whom in the messaging/social context",
    notHereWhen:
      "Notifications settings (FLOW-07); access control/sharing of resources (FLOW-11)",
  },
  {
    flowId: "FLOW-16",
    putHereWhen:
      "Join/participate/manage group spaces, roles, moderation surfaces, visibility of membership/participation",
    notHereWhen:
      "Publishing generic content outside group context (FLOW-13); direct messaging (FLOW-15)",
  },
  {
    flowId: "FLOW-17",
    putHereWhen:
      "Search/browse/discovery feeds, controls affecting discoverability/exposure (e.g., \u201Cshow in search\u201D)",
    notHereWhen:
      "Activity history and clearing (FLOW-18); personalization controls (FLOW-06)",
  },
  {
    flowId: "FLOW-18",
    putHereWhen:
      "Review/manage/clear history signals (search/watch/usage), retention explanations, controls",
    notHereWhen:
      "Security logs/review (FLOW-24); formal data access/export/deletion rights requests (FLOW-25/26/27)",
  },
  {
    flowId: "FLOW-19",
    putHereWhen:
      "Camera/mic/photo/file capture or upload, previews, metadata cues, post-upload management",
    notHereWhen:
      "Permission request for camera/photos/mic (FLOW-10); publishing editor (FLOW-13)",
  },
  {
    flowId: "FLOW-20",
    putHereWhen:
      "Location feature journey: enable location, precision, background use cues, ongoing controls, location-based features",
    notHereWhen:
      "Permission gating itself (FLOW-10); personalization/preferences not tied to location features (FLOW-06)",
  },
  {
    flowId: "FLOW-21",
    putHereWhen:
      "Selecting offering \u2192 payment authorization \u2192 confirmation/receipts; required transaction disclosures",
    notHereWhen:
      "Subscription plan management/cancellation (FLOW-22); returns/refunds/disputes (FLOW-23)",
  },
  {
    flowId: "FLOW-22",
    putHereWhen:
      "Start/manage/change/cancel recurring plans, renewals, billing communications tied to membership",
    notHereWhen:
      "One-time checkout (FLOW-21); account closure (FLOW-28)",
  },
  {
    flowId: "FLOW-23",
    putHereWhen:
      "Returns/refunds/disputes; post-purchase identity/account verification steps; confirmations",
    notHereWhen:
      "General support intake unrelated to returns (FLOW-29); checkout/payment capture (FLOW-21)",
  },
  {
    flowId: "FLOW-24",
    putHereWhen:
      "Review sessions/devices/alerts/access logs; take corrective actions (log out devices, secure account)",
    notHereWhen:
      "Security setup (FLOW-02); history clearing unrelated to security review (FLOW-18)",
  },
  {
    flowId: "FLOW-25",
    putHereWhen:
      "Rights-style access: request/receive access to personal data; entry \u2192 verification \u2192 status/delivery",
    notHereWhen:
      "Content export for reuse/publishing (FLOW-14); history clearing (FLOW-18)",
  },
  {
    flowId: "FLOW-26",
    putHereWhen:
      "Rights-style export/portability: request and receive exports; format/delivery choices; receipt",
    notHereWhen:
      "Content export/import for content work (FLOW-14); OAuth transfer management (FLOW-12)",
  },
  {
    flowId: "FLOW-27",
    putHereWhen:
      "Rights-style deletion/retention: choose scope, consequences, confirm, status/outcome",
    notHereWhen:
      "Account closure (FLOW-28); simple history clearing (FLOW-18)",
  },
  {
    flowId: "FLOW-28",
    putHereWhen:
      "Ending the account relationship (deactivate/delete), reversibility windows, confirmations/receipts",
    notHereWhen:
      "Deleting specific data categories without closing account (FLOW-27); canceling subscription only (FLOW-22)",
  },
  {
    flowId: "FLOW-29",
    putHereWhen:
      "Support intake/reporting abuse/issues; attachments; identity checks; follow-up/status tracking",
    notHereWhen:
      "Returns/refunds (FLOW-23); rights request forms (FLOW-25/26/27)",
  },
];

export default function PlacementRulesPage() {
  const flows = getFlows();

  /** Look up the flow object so we can render its name and link to its slug */
  function flowFor(id: string) {
    return flows.find((f) => f.id === id);
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title="Example placement rules"
        description="Use these rules to decide which flow an example belongs to. Each row explains what fits a given flow and when a different flow is a better match."
      />

      <section className="space-y-4">
        <div className="overflow-hidden rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">Flow</TableHead>
                <TableHead className="min-w-[140px]">Name</TableHead>
                <TableHead className="min-w-[260px]">
                  Put it here when the example is about&hellip;
                </TableHead>
                <TableHead className="min-w-[260px]">
                  Not here when it&rsquo;s actually&hellip; (use instead)
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {PLACEMENT_RULES.map((rule) => {
                const flow = flowFor(rule.flowId);
                return (
                  <TableRow key={rule.flowId}>
                    <TableCell>
                      <Badge variant="outline" className="font-mono text-[11px]">
                        {rule.flowId.replace("FLOW-", "")}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium">
                      {flow ? (
                        <Link
                          href={`/flows/${flow.slug}`}
                          className="underline-offset-4 transition-colors hover:text-primary hover:underline"
                        >
                          {flow.name}
                        </Link>
                      ) : (
                        rule.flowId
                      )}
                    </TableCell>
                    <TableCell className="whitespace-normal text-sm leading-relaxed text-muted-foreground">
                      {rule.putHereWhen}
                    </TableCell>
                    <TableCell className="whitespace-normal text-sm leading-relaxed text-muted-foreground">
                      {rule.notHereWhen}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>

        <p className="text-xs text-muted-foreground">
          {PLACEMENT_RULES.length} flows &middot; Cross-references in the
          &ldquo;not here&rdquo; column point to the suggested alternative flow.
        </p>
      </section>
    </main>
  );
}
