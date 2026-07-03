"use client";
import { useEffect, useState } from "react";
import Modal from "@/components/ui/Modal";
import { ContactForm } from "@/components/contact";

export default function ContactModalController() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onOpen() {
      setOpen(true);
    }
    function onClose() {
      setOpen(false);
    }

    globalThis.addEventListener("openContactModal", onOpen);
    globalThis.addEventListener("closeContactModal", onClose);
    return () => {
      globalThis.removeEventListener("openContactModal", onOpen);
      globalThis.removeEventListener("closeContactModal", onClose);
    };
  }, []);

  return (
    <Modal open={open} onClose={() => setOpen(false)}>
      <ContactForm />
    </Modal>
  );
}
