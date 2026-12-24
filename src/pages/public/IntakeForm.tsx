import { Button } from "@/components/form";
import {
  BureauLoginSection,
  CreditMonitoringSection,
  DocumentsSection,
  Hero,
  IntakeIntro,
  PersonalInfoSection,
  ServicesSection,
} from "@/components/intake";
import { useIntakeForm } from "@/hooks";

export default function IntakeForm() {
  const { validation } = useIntakeForm();

  return (
    <>
      <Hero />
      <div
        id="intake"
        className="mx-auto max-w-3xl scroll-mt-6 space-y-10 px-5 py-12"
      >
        <IntakeIntro />

        <form
          onSubmit={validation.handleSubmit}
          noValidate
          className="space-y-10 rounded-3xl border border-line bg-surface p-6 shadow-2xl shadow-black/40 sm:p-10"
        >
          <PersonalInfoSection validation={validation} />
          <CreditMonitoringSection validation={validation} />
          <BureauLoginSection bureau="equifax" validation={validation} />
          <BureauLoginSection bureau="transunion" validation={validation} />
          <BureauLoginSection bureau="experian" validation={validation} />
          <ServicesSection validation={validation} />
          <DocumentsSection validation={validation} />

          {/* Honeypot: hidden from people and screen readers, bots tend to fill it in */}
          <div
            aria-hidden="true"
            className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
          >
            <label htmlFor="companyWebsite">Leave this field empty</label>
            <input
              id="companyWebsite"
              name="companyWebsite"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={validation.values.companyWebsite}
              onChange={validation.handleChange}
            />
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full"
            loading={validation.isSubmitting}
          >
            {validation.isSubmitting ? "Submitting..." : "SUBMIT"}
          </Button>
        </form>
      </div>
    </>
  );
}
