import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Endpoint } from "./Endpoint";
import { range } from "./Scene";

export default function Cta({ email }: { email: string }) {
  return (
    <div className="h-full flex flex-col justify-center px-6 lg:px-16 lg:pt-16">
      <Endpoint method="POST" path="/contact" status={201} statusText="Created" title="Vamos conversar?" titleClassName="s-fill">
        Freelas, colaborações ou só trocar uma ideia sobre front-end e e-commerce.
      </Endpoint>
      <div className="s-pop flex flex-wrap items-center gap-6" style={range(40, 55)}>
        <Link href="/contact" data-magnetic className="shine inline-flex items-center gap-3 bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium py-3.5 px-7 rounded-full transition-colors">
          POST /contact <ArrowUpRight size={15} />
        </Link>
        <a href={`mailto:${email}`} data-cursor="MAIL" className="u-grow font-mono text-xs text-[#a6a6a6] hover:text-[#f0f0f0]">
          {email}
        </a>
      </div>
    </div>
  );
}
