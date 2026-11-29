import { SelectMenu } from "@/components/shared/select-menu";
import { STOREFRONT_ICON_OPTIONS, STOREFRONT_LIMITS } from "@/config/settings";
import { formStyles } from "@/lib/form-styles";
import { cn } from "@/lib/utils";
import type { StorefrontMobileLink, StorefrontTrustItem } from "@/types/setting";
import { SettingsField, SettingsPanel, SettingsSectionHeader } from "./settings-field";
import { SettingsList } from "./settings-list";
import type { SectionProps } from "./settings-types";

type TextInputProps = {
  id: string;
  label: string;
  value: string;
  error?: string;
  placeholder?: string;
  className?: string;
  onChange: (value: string) => void;
};

function TextInput({ id, label, value, error, placeholder, className, onChange }: TextInputProps) {
  return (
    <SettingsField label={label} htmlFor={id} error={error} className={cn("min-w-45 flex-1", className)}>
      <input
        id={id}
        value={value}
        placeholder={placeholder}
        aria-invalid={!!error || undefined}
        onChange={(event) => onChange(event.target.value)}
        className={cn(formStyles.input, "bg-surface")}
      />
    </SettingsField>
  );
}

function IconInput({ id, value, onChange }: { id: string; value: StorefrontTrustItem["icon"]; onChange: (icon: StorefrontTrustItem["icon"]) => void }) {
  return (
    <SettingsField label="Icon" htmlFor={id} className="w-40 flex-none">
      <SelectMenu id={id} value={value} onChange={onChange} options={STOREFRONT_ICON_OPTIONS} triggerClassName="bg-surface" />
    </SettingsField>
  );
}

export function StorefrontSection({ value, onChange, errorFor }: SectionProps<"storefront">) {
  const err = (path: string) => errorFor(`storefront.${path}`);

  const trustList = (key: "trustItems" | "productTrustItems", label: string, hint: string) => (
    <SettingsList
      label={label}
      hint={hint}
      items={value[key]}
      max={STOREFRONT_LIMITS[key]}
      addLabel="Add badge"
      error={err(key)}
      createItem={(): StorefrontTrustItem => ({ icon: "shield", title: "", description: "" })}
      onChange={(items) => onChange({ [key]: items })}
    >
      {(item, update, index) => (
        <>
          <IconInput id={`${key}-${index}-icon`} value={item.icon} onChange={(icon) => update({ icon })} />
          <TextInput
            id={`${key}-${index}-title`}
            label="Title"
            value={item.title}
            error={err(`${key}.${index}.title`)}
            onChange={(title) => update({ title })}
          />
          <TextInput
            id={`${key}-${index}-description`}
            label="Description"
            value={item.description}
            error={err(`${key}.${index}.description`)}
            onChange={(description) => update({ description })}
          />
        </>
      )}
    </SettingsList>
  );

  return (
    <div className="flex flex-col gap-6">
      <SettingsSectionHeader
        title="Storefront"
        description="Announcements, menus, badges and home page sections on chocofestbd.com."
      />

      <SettingsPanel>
        <SettingsList
          label="Announcement bar"
          hint="Rotating messages in the dark bar above the header."
          items={value.announcements}
          max={STOREFRONT_LIMITS.announcements}
          addLabel="Add message"
          error={err("announcements")}
          createItem={() => ""}
          onChange={(announcements) => onChange({ announcements })}
        >
          {(message, _update, index) => (
            <TextInput
              id={`announcement-${index}`}
              label={`Message ${index + 1}`}
              value={message}
              error={err(`announcements.${index}`)}
              onChange={(text) => onChange({ announcements: value.announcements.map((item, position) => (position === index ? text : item)) })}
            />
          )}
        </SettingsList>
        <TextInput
          id="announcement-trust"
          label="Trust text"
          placeholder="100% authentic · Cash on delivery"
          value={value.announcementTrust}
          error={err("announcementTrust")}
          className="max-w-110"
          onChange={(announcementTrust) => onChange({ announcementTrust })}
        />
      </SettingsPanel>

      <SettingsPanel>
        <SettingsList
          label="Header menu"
          hint="Links next to “All categories”. A tag shows a small badge, for example “Hot”."
          items={value.headerLinks}
          max={STOREFRONT_LIMITS.headerLinks}
          addLabel="Add link"
          error={err("headerLinks")}
          createItem={() => ({ label: "", href: "/", tag: "" })}
          onChange={(headerLinks) => onChange({ headerLinks })}
        >
          {(link, update, index) => (
            <>
              <TextInput id={`header-${index}-label`} label="Label" value={link.label} error={err(`headerLinks.${index}.label`)} onChange={(label) => update({ label })} />
              <TextInput id={`header-${index}-href`} label="Link" placeholder="/offers" value={link.href} error={err(`headerLinks.${index}.href`)} onChange={(href) => update({ href })} />
              <TextInput id={`header-${index}-tag`} label="Tag" value={link.tag} error={err(`headerLinks.${index}.tag`)} className="max-w-28" onChange={(tag) => update({ tag })} />
            </>
          )}
        </SettingsList>
      </SettingsPanel>

      <SettingsPanel>
        <SettingsList
          label="Mobile menu"
          hint="Shortcut links under the categories in the mobile menu."
          items={value.mobileLinks}
          max={STOREFRONT_LIMITS.mobileLinks}
          addLabel="Add link"
          error={err("mobileLinks")}
          createItem={(): StorefrontMobileLink => ({ label: "", href: "/", icon: "gift", tag: "" })}
          onChange={(mobileLinks) => onChange({ mobileLinks })}
        >
          {(link, update, index) => (
            <>
              <IconInput id={`mobile-${index}-icon`} value={link.icon} onChange={(icon) => update({ icon })} />
              <TextInput id={`mobile-${index}-label`} label="Label" value={link.label} error={err(`mobileLinks.${index}.label`)} onChange={(label) => update({ label })} />
              <TextInput id={`mobile-${index}-href`} label="Link" placeholder="/offers" value={link.href} error={err(`mobileLinks.${index}.href`)} onChange={(href) => update({ href })} />
              <TextInput id={`mobile-${index}-tag`} label="Tag" value={link.tag} error={err(`mobileLinks.${index}.tag`)} className="max-w-28" onChange={(tag) => update({ tag })} />
            </>
          )}
        </SettingsList>
      </SettingsPanel>

      <SettingsPanel>
        <SettingsList
          label="Footer columns"
          hint="Link columns between the logo and the contact details."
          items={value.footerGroups}
          max={STOREFRONT_LIMITS.footerGroups}
          addLabel="Add column"
          error={err("footerGroups")}
          createItem={() => ({ heading: "", links: [] })}
          onChange={(footerGroups) => onChange({ footerGroups })}
        >
          {(group, update, index) => (
            <div className="flex w-full flex-col gap-3">
              <TextInput
                id={`footer-${index}-heading`}
                label="Column heading"
                value={group.heading}
                error={err(`footerGroups.${index}.heading`)}
                className="max-w-80"
                onChange={(heading) => update({ heading })}
              />
              <SettingsList
                label="Links"
                items={group.links}
                max={STOREFRONT_LIMITS.footerLinks}
                addLabel="Add link"
                error={err(`footerGroups.${index}.links`)}
                createItem={() => ({ label: "", href: "/" })}
                onChange={(links) => update({ links })}
              >
                {(link, updateLink, linkIndex) => (
                  <>
                    <TextInput
                      id={`footer-${index}-${linkIndex}-label`}
                      label="Label"
                      value={link.label}
                      error={err(`footerGroups.${index}.links.${linkIndex}.label`)}
                      onChange={(label) => updateLink({ label })}
                    />
                    <TextInput
                      id={`footer-${index}-${linkIndex}-href`}
                      label="Link"
                      placeholder="/faq"
                      value={link.href}
                      error={err(`footerGroups.${index}.links.${linkIndex}.href`)}
                      onChange={(href) => updateLink({ href })}
                    />
                  </>
                )}
              </SettingsList>
            </div>
          )}
        </SettingsList>
      </SettingsPanel>

      <SettingsPanel>{trustList("trustItems", "Trust badges", "The badge band at the bottom of the home page.")}</SettingsPanel>

      <SettingsPanel>{trustList("productTrustItems", "Product page badges", "Small badges under the buy buttons on every product page.")}</SettingsPanel>

      <SettingsPanel>
        <SettingsList
          label="Home product sections"
          hint="Product rows for a category. The first shows after New arrivals, the rest after Shop by brand."
          items={value.homeRails}
          max={STOREFRONT_LIMITS.homeRails}
          addLabel="Add section"
          error={err("homeRails")}
          createItem={() => ({ title: "", category: "", moreLabel: "View all" })}
          onChange={(homeRails) => onChange({ homeRails })}
        >
          {(rail, update, index) => (
            <>
              <TextInput id={`rail-${index}-title`} label="Title" value={rail.title} error={err(`homeRails.${index}.title`)} onChange={(title) => update({ title })} />
              <TextInput
                id={`rail-${index}-category`}
                label="Category slug"
                placeholder="lindt"
                value={rail.category}
                error={err(`homeRails.${index}.category`)}
                onChange={(category) => update({ category: category.trim().toLowerCase() })}
              />
              <TextInput
                id={`rail-${index}-more`}
                label="View all label"
                value={rail.moreLabel}
                error={err(`homeRails.${index}.moreLabel`)}
                className="max-w-44"
                onChange={(moreLabel) => update({ moreLabel })}
              />
            </>
          )}
        </SettingsList>
      </SettingsPanel>

      <SettingsPanel>
        <SettingsList
          label="Popular searches"
          hint="Suggestions shown when a shopper opens the search box."
          items={value.popularSearches}
          max={STOREFRONT_LIMITS.popularSearches}
          addLabel="Add search"
          error={err("popularSearches")}
          createItem={() => ""}
          onChange={(popularSearches) => onChange({ popularSearches })}
        >
          {(term, _update, index) => (
            <TextInput
              id={`search-${index}`}
              label={`Search ${index + 1}`}
              value={term}
              error={err(`popularSearches.${index}`)}
              onChange={(text) => onChange({ popularSearches: value.popularSearches.map((item, position) => (position === index ? text : item)) })}
            />
          )}
        </SettingsList>
      </SettingsPanel>
    </div>
  );
}
