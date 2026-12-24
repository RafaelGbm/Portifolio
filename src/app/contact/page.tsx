import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { Endpoint } from "@/components/Endpoint";
import { getProfile } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contato",
  description: "Envie uma mensagem para Rafael Gaspar.",
  alternates: { canonical: "/contact" },
};

export default async function Contact() {
  const profile = await getProfile();
  return (
    <div className="px-6 lg:px-16 pt-32 pb-24 max-w-[78rem]">
      <Endpoint as="h1" method="POST" path="/contact" status={201} statusText="Created" title="Fale comigo">
        Preencha o body, envie o request e veja a response ao vivo. Aberto a freelas, colaborações e boas conversas sobre front-end e e-commerce.
      </Endpoint>
      <ContactForm email={profile.email} />
    </div>
  );
}
