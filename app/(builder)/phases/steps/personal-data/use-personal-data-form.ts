"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useApplicationStore } from "@/store/applicationStore";
import { formatRelativeTime } from "@/lib/utils/relativeTime";
import { getPersonalFormDefaults, getPersonalProgress, personalDataSchema, toPersonalData, type PersonalDataForm } from "./model";

function useSaveStatus(lastSaved: Date | null, isDirty: boolean) {
  const [text, setText] = useState("");
  useEffect(() => {
    const update = () => { setText(formatRelativeTime(lastSaved)); };
    update();
    const interval = setInterval(update, 5000);
    return () => { clearInterval(interval); };
  }, [lastSaved]);
  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => { if (isDirty) event.preventDefault(); };
    window.addEventListener("beforeunload", warn);
    return () => { window.removeEventListener("beforeunload", warn); };
  }, [isDirty]);
  return text;
}

export function usePersonalDataForm() {
  const router = useRouter();
  const push: typeof router.push = (...args) => { router.push(...args); };
  const { personalData, setPersonalData, nextStep, lastSaved } = useApplicationStore();
  const [activeField, setActiveField] = useState<string>("default");
  const form = useForm<PersonalDataForm>({ resolver: zodResolver(personalDataSchema), defaultValues: getPersonalFormDefaults(personalData), mode: "onChange" });
  const values = useWatch({ control: form.control });
  const savedText = useSaveStatus(lastSaved, form.formState.isDirty);
  function submit(data: PersonalDataForm) {
    setPersonalData(toPersonalData(data));
    nextStep();
    push("/phases/berufserfahrung");
  }
  return { form, submit, activeField, setActiveField, progress: getPersonalProgress(values), savedText, push };
}
