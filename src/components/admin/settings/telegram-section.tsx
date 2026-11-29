"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { sendTelegramTestAction } from "@/actions/setting.actions";
import { Icon } from "@/components/shared/icon";
import { ToggleSwitch } from "@/components/shared/toggle-switch";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { NOTIFICATION_SEVERITY_BADGES, NOTIFICATION_TYPES } from "@/config/notifications";
import { TELEGRAM_EVENTS } from "@/config/settings";
import { formStyles } from "@/lib/form-styles";
import { tableStyles } from "@/lib/table-styles";
import { cn } from "@/lib/utils";
import type { TelegramStatus } from "@/types/setting";
import {
  SettingsCallout,
  SettingsEyebrow,
  SettingsField,
  SettingsMethodHeader,
  SettingsPanel,
  SettingsSectionHeader,
  SettingsTile,
} from "./settings-field";
import type { SectionProps } from "./settings-types";

type TelegramSectionProps = SectionProps<"notifications"> & { status: TelegramStatus | null };

export function TelegramSection({ value, onChange, errorFor, status }: TelegramSectionProps) {
  const [isSending, startSending] = useTransition();
  const [showToken, setShowToken] = useState(false);
  const [lastTest, setLastTest] = useState("");
  const filled = !!value.telegramBotToken && !!value.telegramChatId;
  // The server can still use the .env values when the fields are empty
  const usingEnv = !value.telegramBotToken && !value.telegramChatId && !!status?.configured;
  const ready = filled || usingEnv;
  const telegramOff = !ready || !value.telegramEnabled;
  const enabledCount = TELEGRAM_EVENTS.filter((event) => value.events[event.type]?.telegram).length;
  const tokenError = errorFor("notifications.telegramBotToken");
  const chatError = errorFor("notifications.telegramChatId");

  const subtitle = !value.telegramEnabled
    ? "Off — staff get alerts in the dashboard only"
    : ready
      ? status?.chatTitle
        ? `Connected to “${status.chatTitle}”`
        : "Connected to Telegram"
      : "Add the bot token and group ID";

  const sendTest = () => {
    if (!ready) {
      toast.error("Can’t send yet", { description: "Add the bot token and group chat ID" });
      return;
    }

    startSending(async () => {
      const result = await sendTelegramTestAction({
        botToken: filled ? value.telegramBotToken.trim() : "",
        chatId: filled ? value.telegramChatId.trim() : "",
      });
      if (result.success) {
        setLastTest("Test sent just now");
        toast.success("Test message sent", { description: `Check the ${status?.chatTitle ?? "staff"} group` });
      } else {
        toast.error("Can’t send yet", { description: result.message });
      }
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <SettingsSectionHeader title="Notifications" description="Staff alerts on Telegram." />

      <SettingsPanel>
        <SettingsMethodHeader badge={<SettingsTile icon="send" tone="sky" />} title="Telegram" subtitle={subtitle}>
          <ToggleSwitch
            ariaLabel="Enable Telegram"
            checked={value.telegramEnabled}
            onChange={(telegramEnabled) => onChange({ telegramEnabled })}
          />
        </SettingsMethodHeader>

        {value.telegramEnabled && (
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-4">
            <SettingsField
              label="Bot token"
              htmlFor="tg-token"
              required={!usingEnv}
              error={tokenError}
              hint="From @BotFather on Telegram."
            >
              <div className={cn(formStyles.inputGroup, "bg-surface")}>
                <input
                  id="tg-token"
                  type={showToken ? "text" : "password"}
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="123456789:ABC…"
                  value={value.telegramBotToken}
                  aria-invalid={!!tokenError || undefined}
                  onChange={(event) => onChange({ telegramBotToken: event.target.value })}
                  className={cn(formStyles.groupInput, "font-mono")}
                />
                <Button variant="ghost" size="sm" className="m-1 h-auto" onClick={() => setShowToken(!showToken)}>
                  {showToken ? "Hide" : "Show"}
                </Button>
              </div>
            </SettingsField>
            <SettingsField
              label="Group chat ID"
              htmlFor="tg-chat"
              required={!usingEnv}
              error={chatError}
              hint="Add the bot to the group first."
            >
              <input
                id="tg-chat"
                inputMode="numeric"
                autoComplete="off"
                spellCheck={false}
                placeholder="-100XXXXXXXXXX"
                value={value.telegramChatId}
                aria-invalid={!!chatError || undefined}
                onChange={(event) => onChange({ telegramChatId: event.target.value })}
                className={cn(formStyles.input, "bg-surface font-mono")}
              />
            </SettingsField>
            {usingEnv && (
              <SettingsCallout tone="warning" className="col-span-full">
                Using the bot token and chat ID from the server’s .env file. Add them here to manage them from the dashboard.
              </SettingsCallout>
            )}
            <div className="col-span-full flex flex-wrap items-center gap-2">
              <Button variant="outline" size="sm" onClick={sendTest} aria-busy={isSending || undefined}>
                <Icon name="send" size={15} strokeWidth={1.8} />
                {isSending ? "Sending…" : "Send test message"}
              </Button>
              <span className="text-xs text-ink-3">{lastTest || (status?.botUsername ? `Bot @${status.botUsername}` : "")}</span>
            </div>
          </div>
        )}
      </SettingsPanel>

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <SettingsEyebrow>Staff alerts by event</SettingsEyebrow>
          <span className="text-xs text-ink-3">{enabledCount} on Telegram</span>
        </div>
        <div className={tableStyles.wrapper}>
          <table className={tableStyles.table}>
            <thead>
              <tr>
                <th className={tableStyles.head}>Event</th>
                <th className={tableStyles.head}>Priority</th>
                <th className={cn(tableStyles.head, "text-center")}>Telegram</th>
              </tr>
            </thead>
            <tbody className={tableStyles.body}>
              {TELEGRAM_EVENTS.map((event) => {
                const type = NOTIFICATION_TYPES[event.type];
                const priority = NOTIFICATION_SEVERITY_BADGES[event.priority];

                return (
                  <tr key={event.type} className={tableStyles.row}>
                    <td data-label="Event" className={tableStyles.cell}>
                      <span className="flex items-center gap-3">
                        <SettingsTile icon={type.listIcon ?? type.icon} tone={type.tile} small />
                        <span className="flex flex-col text-left">
                          <span className="font-medium text-ink">{event.label}</span>
                          <span className="text-xs text-ink-3">{event.description}</span>
                        </span>
                      </span>
                    </td>
                    <td data-label="Priority" className={tableStyles.cell}>
                      <Badge size="sm" variant={priority.variant}>
                        {priority.label}
                      </Badge>
                    </td>
                    <td data-label="Telegram" className={cn(tableStyles.cell, "text-center")}>
                      <ToggleSwitch
                        ariaLabel={`Telegram: ${event.label}`}
                        disabled={telegramOff}
                        checked={value.events[event.type]?.telegram ?? false}
                        onChange={(telegram) => onChange({ events: { ...value.events, [event.type]: { telegram } } })}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
