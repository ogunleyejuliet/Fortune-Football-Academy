"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ENQUIRY_TOPICS, type ProgrammeInterest } from "@/data/publicContent";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { DescriptionList } from "@/components/ui/DescriptionList";
import { FormField } from "@/components/ui/FormField";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import themeStyles from "@/app/(public)/public-theme.module.css";
import styles from "./EnquiryForm.module.css";

export interface EnquiryFormProps {
  initialProgramme?: string;
  initialTopic?: string;
  /** Keep live simulated states isolated to Storybook; production uses preview-only mode until backend exists. */
  storybookState?: "preview" | "loading" | "error" | "confirmed";
}

function normalizeProgramme(raw?: string): ProgrammeInterest {
  if (raw === "foundation" || raw === "tdp" || raw === "unsure") return raw;
  return "unsure";
}

const PROGRAMME_LABELS: Record<ProgrammeInterest, string> = {
  foundation: "Foundation",
  tdp: "Talent Development Programme",
  unsure: "Not sure yet",
};

export function EnquiryForm({
  initialProgramme,
  initialTopic,
  storybookState = "preview",
}: EnquiryFormProps) {
  const [guardianName, setGuardianName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [programme, setProgramme] = useState<ProgrammeInterest>(() => normalizeProgramme(initialProgramme));
  // Only untouched fields follow topic changes. An explicit empty string stays empty.
  const [editedMessage, setEditedMessage] = useState<string | null>(null);
  const suggestion = initialTopic === "fees" || initialTopic === "visit" ? ENQUIRY_TOPICS[initialTopic] : "";
  const message = editedMessage ?? suggestion;

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [reviewed, setReviewed] = useState(false);
  const reviewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialProgramme) setProgramme(normalizeProgramme(initialProgramme));
  }, [initialProgramme]);

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (!guardianName.trim()) next.guardianName = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "Enter a valid email address.";
    const digits = phone.replace(/\D/g, "");
    if (!/^\+?[0-9 ()-]+$/.test(phone.trim()) || digits.length < 7 || digits.length > 15) {
      next.phone = "Enter a phone number we can reach you on.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setReviewed(true);
    window.requestAnimationFrame(() => reviewRef.current?.focus());
  };

  const handleClear = () => {
    setGuardianName("");
    setEmail("");
    setPhone("");
    setProgramme("unsure");
    setEditedMessage("");
    setErrors({});
    setReviewed(false);
  };

  if (storybookState === "confirmed") {
    return (
      <div className={styles.previewBox} role="status">
        <strong>Thanks for getting in touch.</strong>
        <p style={{ margin: 0 }}>
          An academy representative will contact you to discuss your preferred programme and next steps.
          Reference: <strong>FFA-DEMO-001</strong>.
        </p>
        <div className={styles.actions}>
          <Link href="/programmes" className={themeStyles.ffaAngledBtn}>
            Explore programmes
          </Link>
          <Link href="/">Back home</Link>
        </div>
      </div>
    );
  }

  if (reviewed) {
    return (
      <div ref={reviewRef} tabIndex={-1} className={styles.previewBox} role="status">
        <strong>Review your enquiry. Nothing has been sent.</strong>
        <DescriptionList
          items={[
            { term: "Parent or guardian", description: guardianName },
            { term: "Email address", description: email },
            { term: "Phone number", description: phone },
            { term: "Programme of interest", description: PROGRAMME_LABELS[programme] },
            { term: "Message", description: message.trim() || "None provided" },
          ]}
        />
        <div className={styles.actions}>
          <Button type="button" variant="primary" onClick={() => setReviewed(false)}>
            Edit details
          </Button>
          <Button type="button" variant="outlined" onClick={handleClear}>
            Clear form
          </Button>
          <Link href="/programmes">Explore programmes</Link>
        </div>
      </div>
    );
  }

  return (
    <form className={styles.formWrap} onSubmit={handleSubmit} noValidate>
      {storybookState === "error" && (
        <Alert
          tone="error"
          title="We couldn’t confirm whether your enquiry arrived."
          description="Retry to check the same request or contact the academy."
          action={
            <Button type="submit" size="small">
              Try again
            </Button>
          }
        />
      )}

      <FormField label="Parent or guardian’s full name" required error={errors.guardianName}>
        {(props) => (
          <Input
            {...props}
            autoComplete="name"
            maxLength={100}
            value={guardianName}
            onChange={(e) => setGuardianName(e.target.value)}
            invalid={Boolean(errors.guardianName)}
          />
        )}
      </FormField>

      <div className={styles.row}>
        <FormField label="Email address" required error={errors.email}>
          {(props) => (
            <Input
              {...props}
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              invalid={Boolean(errors.email)}
            />
          )}
        </FormField>

        <FormField label="Phone number" required error={errors.phone}>
          {(props) => (
            <Input
              {...props}
              type="tel"
              autoComplete="tel"
              maxLength={24}
              placeholder="+234"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              invalid={Boolean(errors.phone)}
            />
          )}
        </FormField>
      </div>

      <FormField label="Programme of interest" required>
        {(props) => (
          <Select
            {...props}
            value={programme}
            onValueChange={(val) => setProgramme(normalizeProgramme(val))}
            options={[
              { value: "foundation", label: "Foundation" },
              { value: "tdp", label: "Talent Development Programme" },
              { value: "unsure", label: "Not sure yet" },
            ]}
          />
        )}
      </FormField>

      <FormField label="Message (optional)">
        {(props) => (
          <Textarea
            {...props}
            rows={3}
            maxLength={1000}
            value={message}
            onChange={(e) => setEditedMessage(e.target.value)}
          />
        )}
      </FormField>

      <p className={styles.privacyNote}>
        Review your details on this device. Please leave out your child's personal or medical
        information. <Link href="/contact#privacy">How we use your details</Link>
      </p>

      <div>
        <button
          type="submit"
          disabled={storybookState === "loading"}
          aria-busy={storybookState === "loading" || undefined}
          className={themeStyles.ffaAngledBtn}
        >
          {storybookState === "loading" ? "Sending enquiry…" : "Review enquiry"}
        </button>
      </div>
    </form>
  );
}
