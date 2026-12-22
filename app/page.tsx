"use client";

import { useCallback, useRef, useState } from "react";
import { TopHeader } from "@/components/TopHeader";
import { ChatSimulator } from "@/components/ChatSimulator";
import { CrmDashboard } from "@/components/CrmDashboard";
import {
  ChatMessage,
  CrmLogEntry,
  LeadProfile,
  PropertyListing,
  VIEWING_SLOTS,
  ViewingSlot,
  createInitialLead,
  createInitialLogs,
  createInitialMessages,
  formatTimeNow,
  processUserMessage,
} from "@/lib/demo-data";

export default function HomePage() {
  const [lead, setLead] = useState<LeadProfile>(() => createInitialLead());
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    createInitialMessages()
  );
  const [logs, setLogs] = useState<CrmLogEntry[]>(() => createInitialLogs());
  const [isTyping, setIsTyping] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const appendLog = useCallback((entry: CrmLogEntry) => {
    setLogs((prev) => [entry, ...prev]);
  }, []);

  const handleSendMessage = useCallback(
    (text: string) => {
      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        sender: "user",
        text,
        timestamp: formatTimeNow(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setIsTyping(true);

      const result = processUserMessage(text, lead);

      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setLead(result.updatedLead);
        if (result.newLogs.length > 0) {
          setLogs((prev) => [...result.newLogs.reverse(), ...prev]);
        }

        const aiMsg: ChatMessage = {
          id: `ai-${Date.now()}`,
          sender: "ai",
          text: result.replyText,
          timestamp: formatTimeNow(),
          chips: result.chips,
          showSlots: result.showSlots,
          meta: result.meta,
        };

        setMessages((prev) => [...prev, aiMsg]);
        setIsTyping(false);
      }, 420);
    },
    [lead]
  );

  const handleAskProperty = useCallback(
    (property: PropertyListing) => {
      handleSendMessage(`What's the price and parking for the ${property.shortName}?`);
    },
    [handleSendMessage]
  );

  const handleSelectSlot = useCallback(
    (slot: ViewingSlot) => {
      const timestamp = formatTimeNow();
      setLead((prev) => ({
        ...prev,
        selectedSlotId: slot.id,
        bookingStatus: "Awaiting Confirmation",
        assignedAgent: slot.agent,
      }));

      appendLog({
        id: `log-${Date.now()}-slot`,
        timestamp,
        title: "Viewing request logged — awaiting agent confirmation",
        detail: `Requested ${slot.dateLabel} at ${slot.time} with ${slot.agent}.`,
        category: "booking",
      });

      setMessages((prev) => [
        ...prev,
        {
          id: `user-slot-${Date.now()}`,
          sender: "user",
          text: `Request viewing: ${slot.dateLabel} at ${slot.time}`,
          timestamp,
        },
        {
          id: `ai-slot-${Date.now() + 1}`,
          sender: "ai",
          text: `Your viewing request for **${slot.dateLabel} at ${slot.time}** with **${slot.agent}** has been logged in the CRM.\n\nYou can now test the agent handoff actions (**Confirm Viewing** or **Reassign Slot**) in the right-hand dashboard.`,
          timestamp,
          meta: "Synced to CRM calendar • Awaiting confirmation",
        },
      ]);
    },
    [appendLog]
  );

  const handleConfirmViewing = useCallback(() => {
    const slot = VIEWING_SLOTS.find((s) => s.id === lead.selectedSlotId);
    if (!slot) return;
    const timestamp = formatTimeNow();

    setLead((prev) => ({
      ...prev,
      bookingStatus: "Confirmed",
    }));

    appendLog({
      id: `log-${Date.now()}-confirm`,
      timestamp,
      title: "Viewing confirmed by agent",
      detail: `${slot.agent} confirmed ${slot.dateLabel} at ${slot.time}. Calendar invite queued.`,
      category: "agent",
    });

    setMessages((prev) => [
      ...prev,
      {
        id: `ai-confirm-${Date.now()}`,
        sender: "ai",
        text: `Great news! **${slot.agent}** has confirmed your viewing for **${slot.dateLabel} at ${slot.time}**. A calendar confirmation has been queued for you.`,
        timestamp,
        meta: "Booking status: Confirmed",
      },
    ]);
  }, [appendLog, lead.selectedSlotId]);

  const handleReassignSlot = useCallback(() => {
    if (!lead.selectedSlotId) return;
    const currentIndex = VIEWING_SLOTS.findIndex(
      (s) => s.id === lead.selectedSlotId
    );
    const nextSlot = VIEWING_SLOTS[(currentIndex + 1) % VIEWING_SLOTS.length];
    const timestamp = formatTimeNow();

    setLead((prev) => ({
      ...prev,
      selectedSlotId: nextSlot.id,
      assignedAgent: nextSlot.agent,
      bookingStatus: "Reassigned",
    }));

    appendLog({
      id: `log-${Date.now()}-reassign`,
      timestamp,
      title: "Slot reassigned by agent",
      detail: `Viewing moved to ${nextSlot.dateLabel} at ${nextSlot.time} (${nextSlot.agent}).`,
      category: "agent",
    });

    setMessages((prev) => [
      ...prev,
      {
        id: `ai-reassign-${Date.now()}`,
        sender: "ai",
        text: `Your viewing slot has been updated to **${nextSlot.dateLabel} at ${nextSlot.time}** with **${nextSlot.agent}**. Click **Confirm Viewing** in the dashboard to lock it in.`,
        timestamp,
        meta: "Booking status: Reassigned",
      },
    ]);
  }, [appendLog, lead.selectedSlotId]);

  const handleReset = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsTyping(false);
    setLead(createInitialLead());
    setMessages(createInitialMessages());
    setLogs(createInitialLogs());
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <TopHeader onReset={handleReset} />
      <main className="mx-auto grid max-w-[1600px] grid-cols-1 gap-4 px-4 py-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ChatSimulator
            messages={messages}
            lead={lead}
            isTyping={isTyping}
            onSendMessage={handleSendMessage}
            onSelectSlot={handleSelectSlot}
            onAskProperty={handleAskProperty}
          />
        </div>
        <div className="lg:col-span-5">
          <CrmDashboard
            lead={lead}
            logs={logs}
            onConfirmViewing={handleConfirmViewing}
            onReassignSlot={handleReassignSlot}
          />
        </div>
      </main>
    </div>
  );
}
