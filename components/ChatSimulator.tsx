"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import {
  Bot,
  CalendarClock,
  CheckCircle2,
  MapPin,
  Maximize2,
  Send,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";
import {
  APPROVED_PROPERTIES,
  ChatMessage,
  LeadProfile,
  PropertyListing,
  VIEWING_SLOTS,
  ViewingSlot,
} from "@/lib/demo-data";
import { US_STATES } from "@/lib/us-locations";

interface ChatSimulatorProps {
  messages: ChatMessage[];
  lead: LeadProfile;
  isTyping: boolean;
  onSendMessage: (text: string) => void;
  onSelectSlot: (slot: ViewingSlot) => void;
  onAskProperty: (property: PropertyListing) => void;
}

function renderFormattedText(text: string) {
  const lines = text.split("\n");
  return lines.map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <span key={lineIdx} className="block">
        {parts.map((part, partIdx) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return (
              <strong key={partIdx} className="font-semibold text-inherit">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return <span key={partIdx}>{part}</span>;
        })}
        {line === "" && <span className="block h-2" />}
      </span>
    );
  });
}

export function ChatSimulator({
  messages,
  lead,
  isTyping,
  onSendMessage,
  onSelectSlot,
  onAskProperty,
}: ChatSimulatorProps) {
  const [input, setInput] = useState("");
  const [selectedState, setSelectedState] = useState("CA");
  const [selectedCounty, setSelectedCounty] = useState("Los Angeles County");
  const [selectedCity, setSelectedCity] = useState("Los Angeles");
  const [customTown, setCustomTown] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  const activeStateObj =
    US_STATES.find((s) => s.code === selectedState) || US_STATES[0];
  const countyNames = Object.keys(activeStateObj.counties);
  const activeCounty = countyNames.includes(selectedCounty)
    ? selectedCounty
    : countyNames[0];
  const cityNames = activeStateObj.counties[activeCounty] || [];
  const activeCity =
    selectedCity === "__custom__"
      ? "__custom__"
      : cityNames.includes(selectedCity)
      ? selectedCity
      : cityNames[0] || "";

  const handleStateChange = (code: string) => {
    setSelectedState(code);
    const nextState = US_STATES.find((s) => s.code === code) || US_STATES[0];
    const nextCounty = Object.keys(nextState.counties)[0];
    setSelectedCounty(nextCounty);
    setSelectedCity(nextState.counties[nextCounty]?.[0] || "");
    setCustomTown("");
  };

  const handleCountyChange = (county: string) => {
    setSelectedCounty(county);
    setSelectedCity(activeStateObj.counties[county]?.[0] || "");
    setCustomTown("");
  };

  const handleApplyUsLocation = () => {
    if (isTyping) return;
    const place =
      activeCity === "__custom__" && customTown.trim()
        ? customTown.trim()
        : activeCity === "__custom__"
        ? "Countryside / Rural area"
        : activeCity;
    const formatted = `${place}, ${activeCounty}, ${activeStateObj.code}`;
    onSendMessage(`Preferred area: ${formatted}`);
  };

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isTyping) return;
    onSendMessage(trimmed);
    setInput("");
  };

  return (
    <section className="flex min-h-[680px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs lg:h-[calc(100vh-104px)]">
      {/* Panel Header */}
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4F46E5] text-white shadow-xs">
            <Bot className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[#0F172A]">
              Live AI Property Assistant
            </h2>
            <p className="text-[11px] text-slate-500">
              After-hours chat simulator • Responds from approved data only
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-medium text-[#4F46E5]">
          <ShieldCheck className="h-3.5 w-3.5" />
          Grounded AI
        </span>
      </div>

      {/* Approved Property Listings Bar */}
      <div className="border-b border-slate-100 bg-[#F8FAFC] px-4 py-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Approved Property Catalog ({APPROVED_PROPERTIES.length})
          </span>
          <span className="text-[11px] text-slate-400">
            Click a listing to ask
          </span>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {APPROVED_PROPERTIES.map((property) => {
            const isSelected = lead.interestedPropertyId === property.id;
            return (
              <button
                key={property.id}
                type="button"
                onClick={() => onAskProperty(property)}
                className={`group rounded-xl border p-2.5 text-left transition ${
                  isSelected
                    ? "border-[#4F46E5] bg-indigo-50/60 ring-1 ring-[#4F46E5]/20"
                    : "border-slate-200 bg-white hover:border-indigo-300 hover:shadow-xs"
                }`}
              >
                <div className="flex items-start justify-between gap-1.5">
                  <span className="text-xs font-semibold text-[#0F172A] group-hover:text-[#4F46E5]">
                    {property.shortName}
                  </span>
                  <span
                    className={`shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-medium ${
                      property.status === "Available"
                        ? "bg-emerald-50 text-[#059669]"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {property.status}
                  </span>
                </div>
                <div className="mt-1 text-xs font-bold text-[#0F172A]">
                  {property.price}
                </div>
                <div className="mt-1 flex items-center gap-2 text-[10px] text-slate-500">
                  <span className="inline-flex items-center gap-0.5 truncate">
                    <MapPin className="h-2.5 w-2.5 shrink-0" />
                    {property.area}
                  </span>
                  <span className="inline-flex items-center gap-0.5 shrink-0">
                    <Maximize2 className="h-2.5 w-2.5 shrink-0" />
                    {property.size}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* US State / County / City Selector */}
      <div className="border-b border-slate-100 bg-white px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600">
            <MapPin className="h-3.5 w-3.5 text-[#4F46E5]" />
            US Area:
          </span>
          <select
            value={selectedState}
            onChange={(e) => handleStateChange(e.target.value)}
            aria-label="Select US State"
            className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-2 py-1 text-xs text-[#0F172A] focus:border-[#4F46E5] focus:outline-none"
          >
            {US_STATES.map((s) => (
              <option key={s.code} value={s.code}>
                {s.name} ({s.code})
              </option>
            ))}
          </select>
          <select
            value={activeCounty}
            onChange={(e) => handleCountyChange(e.target.value)}
            aria-label="Select County"
            className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-2 py-1 text-xs text-[#0F172A] focus:border-[#4F46E5] focus:outline-none"
          >
            {countyNames.map((county) => (
              <option key={county} value={county}>
                {county}
              </option>
            ))}
          </select>
          <select
            value={activeCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            aria-label="Select City"
            className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-2 py-1 text-xs text-[#0F172A] focus:border-[#4F46E5] focus:outline-none"
          >
            {cityNames.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
            <option value="__custom__">Town / Countryside / ZIP...</option>
          </select>
          {activeCity === "__custom__" && (
            <input
              type="text"
              value={customTown}
              onChange={(e) => setCustomTown(e.target.value)}
              placeholder="Enter town, village, or ZIP"
              className="w-44 rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-xs text-[#0F172A] placeholder:text-slate-400 focus:border-[#4F46E5] focus:bg-white focus:outline-none"
            />
          )}
          <button
            type="button"
            disabled={isTyping}
            onClick={handleApplyUsLocation}
            className="ml-auto rounded-lg bg-[#4F46E5] px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
          >
            Use Location
          </button>
        </div>
      </div>

      {/* Chat Messages Area */}
      <div className="custom-scroll flex-1 space-y-4 overflow-y-auto px-4 py-4">
        {messages.map((msg) => {
          const isAi = msg.sender === "ai";
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isAi ? "items-start" : "items-end"}`}
            >
              <div
                className={`flex max-w-[90%] items-end gap-2 sm:max-w-[85%] ${
                  isAi ? "flex-row" : "flex-row-reverse"
                }`}
              >
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                    isAi
                      ? "bg-indigo-100 text-[#4F46E5]"
                      : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {isAi ? (
                    <Sparkles className="h-3.5 w-3.5" />
                  ) : (
                    <User className="h-3.5 w-3.5" />
                  )}
                </div>

                <div
                  className={`rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-xs ${
                    isAi
                      ? "rounded-bl-sm border border-slate-200 bg-white text-slate-800"
                      : "rounded-br-sm bg-[#0F172A] text-white"
                  }`}
                >
                  {renderFormattedText(msg.text)}
                </div>
              </div>

              <div
                className={`mt-1 flex items-center gap-2 px-9 text-[10px] text-slate-400 ${
                  isAi ? "justify-start" : "justify-end"
                }`}
              >
                <span>{msg.timestamp}</span>
                {msg.meta && <span>• {msg.meta}</span>}
              </div>

              {/* Quick Reply Chips */}
              {isAi && msg.chips && msg.chips.length > 0 && (
                <div className="mt-2.5 flex flex-wrap gap-1.5 pl-9">
                  {msg.chips.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      disabled={isTyping}
                      onClick={() => onSendMessage(chip)}
                      className="rounded-full border border-indigo-200 bg-indigo-50/70 px-3 py-1.5 text-xs font-medium text-[#4F46E5] transition hover:border-[#4F46E5] hover:bg-[#4F46E5] hover:text-white disabled:opacity-50"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              )}

              {/* Interactive Viewing Slot Picker */}
              {isAi && msg.showSlots && (
                <div className="mt-3 w-full max-w-[92%] pl-9 sm:max-w-[85%]">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3">
                    <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#059669]">
                      <CalendarClock className="h-3.5 w-3.5" />
                      Available Viewing Slots
                    </div>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {VIEWING_SLOTS.map((slot) => {
                        const isPicked = lead.selectedSlotId === slot.id;
                        return (
                          <button
                            key={slot.id}
                            type="button"
                            onClick={() => onSelectSlot(slot)}
                            className={`flex items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition ${
                              isPicked
                                ? "border-[#059669] bg-[#059669] text-white shadow-xs"
                                : "border-slate-200 bg-white text-slate-700 hover:border-[#059669] hover:bg-emerald-50"
                            }`}
                          >
                            <div>
                              <div className="font-semibold">
                                {slot.dateLabel} • {slot.time}
                              </div>
                              <div
                                className={`text-[10px] ${
                                  isPicked ? "text-emerald-100" : "text-slate-500"
                                }`}
                              >
                                Agent: {slot.agent}
                              </div>
                            </div>
                            {isPicked && (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-white" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {isTyping && (
          <div className="flex items-center gap-2 pl-1">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-[#4F46E5]">
              <Sparkles className="h-3.5 w-3.5" />
            </div>
            <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-3.5 py-2.5 shadow-xs">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-400 [animation-delay:-0.3s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-400 [animation-delay:-0.15s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-400" />
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Chat Input */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-slate-200 bg-white p-3"
      >
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 focus-within:border-[#4F46E5] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#4F46E5]/15">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about price, parking, or book a viewing..."
            className="w-full bg-transparent py-1.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#4F46E5] text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </form>
    </section>
  );
}
