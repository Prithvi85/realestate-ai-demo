"use client";

import {
  Activity,
  BadgeCheck,
  Calendar,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  DollarSign,
  MapPin,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  UserCheck,
} from "lucide-react";
import {
  APPROVED_PROPERTIES,
  CrmLogEntry,
  LeadProfile,
  VIEWING_SLOTS,
} from "@/lib/demo-data";

interface CrmDashboardProps {
  lead: LeadProfile;
  logs: CrmLogEntry[];
  onConfirmViewing: () => void;
  onReassignSlot: () => void;
}

export function CrmDashboard({
  lead,
  logs,
  onConfirmViewing,
  onReassignSlot,
}: CrmDashboardProps) {
  const interestedProperty = APPROVED_PROPERTIES.find(
    (p) => p.id === lead.interestedPropertyId
  );

  const selectedSlot = VIEWING_SLOTS.find((s) => s.id === lead.selectedSlotId);

  const statusStyles = {
    Unqualified: "border-slate-200 bg-slate-100 text-slate-600",
    "In Progress": "border-amber-200 bg-amber-50 text-amber-700",
    Qualified: "border-emerald-200 bg-emerald-50 text-[#059669]",
  }[lead.qualificationStatus];

  const bookingBadgeStyles = {
    "No Request": "border-slate-200 bg-slate-100 text-slate-600",
    "Awaiting Confirmation": "border-amber-200 bg-amber-50 text-amber-700",
    Confirmed: "border-emerald-200 bg-emerald-50 text-[#059669]",
    Reassigned: "border-indigo-200 bg-indigo-50 text-[#4F46E5]",
  }[lead.bookingStatus];

  const scoreBarColor =
    lead.qualificationStatus === "Qualified"
      ? "bg-[#059669]"
      : lead.qualificationStatus === "In Progress"
      ? "bg-amber-500"
      : "bg-slate-400";

  return (
    <section className="custom-scroll flex flex-col gap-4 lg:h-[calc(100vh-104px)] lg:overflow-y-auto lg:pr-1">
      {/* 1. Lead Profile Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F172A] text-white">
              <UserCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-semibold text-[#0F172A]">
                  {lead.name}
                </h2>
              </div>
              <p className="text-xs text-slate-500">
                {lead.channel} • Captured {lead.enquiryTime} (After Hours)
              </p>
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${statusStyles}`}
          >
            {lead.qualificationStatus === "Qualified" ? (
              <BadgeCheck className="h-3.5 w-3.5" />
            ) : lead.qualificationStatus === "In Progress" ? (
              <Clock className="h-3.5 w-3.5" />
            ) : (
              <ShieldAlert className="h-3.5 w-3.5" />
            )}
            {lead.qualificationStatus}
          </span>
        </div>

        {/* Qualification Score Bar */}
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="font-medium text-slate-600">
              AI Qualification Score
            </span>
            <span className="font-bold text-[#0F172A]">{lead.score}/100</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full transition-all duration-500 ${scoreBarColor}`}
              style={{ width: `${lead.score}%` }}
            />
          </div>
        </div>

        {/* Captured Fields */}
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-100 bg-[#F8FAFC] p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
              <DollarSign className="h-3.5 w-3.5 text-[#4F46E5]" />
              Budget Range
            </div>
            <div
              className={`mt-1 text-xs font-semibold ${
                lead.budget ? "text-[#0F172A]" : "text-slate-400 italic"
              }`}
            >
              {lead.budget ?? "Awaiting input..."}
            </div>
          </div>

          <div className="rounded-xl border border-slate-100 bg-[#F8FAFC] p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
              <MapPin className="h-3.5 w-3.5 text-[#4F46E5]" />
              Preferred Area
            </div>
            <div
              className={`mt-1 text-xs font-semibold ${
                lead.preferredArea ? "text-[#0F172A]" : "text-slate-400 italic"
              }`}
            >
              {lead.preferredArea ?? "Awaiting input..."}
            </div>
          </div>

          <div className="rounded-xl border border-slate-100 bg-[#F8FAFC] p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
              <Clock className="h-3.5 w-3.5 text-[#4F46E5]" />
              Move-in Timeline
            </div>
            <div
              className={`mt-1 text-xs font-semibold ${
                lead.moveInTimeline ? "text-[#0F172A]" : "text-slate-400 italic"
              }`}
            >
              {lead.moveInTimeline ?? "Awaiting input..."}
            </div>
          </div>
        </div>

        {interestedProperty && (
          <div className="mt-3 flex items-center justify-between rounded-xl border border-indigo-100 bg-indigo-50/50 px-3 py-2 text-xs">
            <span className="text-slate-600">
              Matched listing:{" "}
              <strong className="text-[#0F172A]">
                {interestedProperty.title}
              </strong>
            </span>
            <span className="font-semibold text-[#4F46E5]">
              {interestedProperty.price}
            </span>
          </div>
        )}
      </div>

      {/* 2. Calendar Availability & Booking Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-[#0F172A]" />
            <h3 className="text-sm font-semibold text-[#0F172A]">
              Calendar Availability &amp; Booking
            </h3>
          </div>
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${bookingBadgeStyles}`}
          >
            {lead.bookingStatus === "Confirmed" && (
              <CheckCircle2 className="h-3 w-3" />
            )}
            {lead.bookingStatus}
          </span>
        </div>

        <p className="mt-1 text-xs text-slate-500">
          Assigned agent:{" "}
          <span className="font-medium text-slate-700">
            {lead.assignedAgent}
          </span>
        </p>

        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {VIEWING_SLOTS.map((slot) => {
            const isSelected = lead.selectedSlotId === slot.id;
            const isConfirmed = isSelected && lead.bookingStatus === "Confirmed";
            return (
              <div
                key={slot.id}
                className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs transition ${
                  isConfirmed
                    ? "border-[#059669] bg-emerald-50 ring-1 ring-[#059669]/20"
                    : isSelected
                    ? "border-[#4F46E5] bg-indigo-50 ring-1 ring-[#4F46E5]/20"
                    : "border-slate-200 bg-[#F8FAFC]"
                }`}
              >
                <div>
                  <div className="font-semibold text-[#0F172A]">
                    {slot.dateLabel} • {slot.time}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {slot.agent}
                  </div>
                </div>
                {isConfirmed ? (
                  <span className="rounded-full bg-[#059669] px-2 py-0.5 text-[10px] font-semibold text-white">
                    Booked
                  </span>
                ) : isSelected ? (
                  <span className="rounded-full bg-[#4F46E5] px-2 py-0.5 text-[10px] font-semibold text-white">
                    Requested
                  </span>
                ) : (
                  <span className="text-[10px] font-medium text-slate-400">
                    Open
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Agent Action Buttons */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
          <button
            type="button"
            disabled={!selectedSlot || lead.bookingStatus === "Confirmed"}
            onClick={onConfirmViewing}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#059669] px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
          >
            <CalendarCheck2 className="h-3.5 w-3.5" />
            Confirm Viewing
          </button>
          <button
            type="button"
            disabled={!selectedSlot}
            onClick={onReassignSlot}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] shadow-xs transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Reassign Slot
          </button>
        </div>
      </div>

      {/* 3. Live CRM Log Feed */}
      <div className="flex flex-1 flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-[#0F172A]" />
            <h3 className="text-sm font-semibold text-[#0F172A]">
              Live CRM Log Feed
            </h3>
          </div>
          <span className="text-[11px] font-medium text-slate-400">
            {logs.length} events
          </span>
        </div>

        <div className="custom-scroll max-h-[260px] space-y-2.5 overflow-y-auto pr-1">
          {logs.map((entry) => {
            const dotColor =
              entry.category === "qualification"
                ? "bg-[#059669]"
                : entry.category === "booking"
                ? "bg-[#4F46E5]"
                : entry.category === "agent"
                ? "bg-[#0F172A]"
                : entry.category === "ai"
                ? "bg-indigo-400"
                : "bg-slate-400";
            return (
              <div
                key={entry.id}
                className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-[#F8FAFC] p-2.5"
              >
                <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${dotColor}`} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-xs font-semibold text-[#0F172A]">
                      {entry.title}
                    </span>
                    <span className="shrink-0 text-[10px] font-medium text-slate-400">
                      {entry.timestamp}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-slate-600">
                    {entry.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-3 flex items-center gap-1.5 border-t border-slate-100 pt-2.5 text-[11px] text-slate-400">
          <Sparkles className="h-3 w-3 text-[#4F46E5]" />
          Simulated CRM webhook sync — zero external API keys required
        </div>
      </div>
    </section>
  );
}
