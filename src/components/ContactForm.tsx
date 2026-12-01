"use client";

import { useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="flex h-full flex-col items-center justify-center text-center">
        <p className="font-display text-3xl tracking-wide text-velvet-orchid">
          Mensagem registrada!
        </p>
        <p className="mt-3 font-body text-sm text-ink/60">
          Este é um formulário ilustrativo do protótipo — ainda não está
          conectado a um envio real. Para falar com a gente agora, use o
          Instagram.
        </p>
      </div>
    );
  }

  return (
    <form
      className="flex flex-col gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <label className="flex flex-col gap-1.5">
        <span className="font-body text-xs font-semibold tracking-wide text-ink/60 uppercase">
          Nome
        </span>
        <input
          required
          className="rounded-md border border-ink/15 bg-offwhite px-4 py-3 font-body text-sm outline-none focus-visible:ring-2 focus-visible:ring-velvet-orchid"
          placeholder="Seu nome"
        />
      </label>
      <label className="flex flex-col gap-1.5">
        <span className="font-body text-xs font-semibold tracking-wide text-ink/60 uppercase">
          E-mail
        </span>
        <input
          required
          type="email"
          className="rounded-md border border-ink/15 bg-offwhite px-4 py-3 font-body text-sm outline-none focus-visible:ring-2 focus-visible:ring-velvet-orchid"
          placeholder="voce@email.com"
        />
      </label>
      <label className="flex flex-col gap-1.5">
        <span className="font-body text-xs font-semibold tracking-wide text-ink/60 uppercase">
          Mensagem
        </span>
        <textarea
          required
          rows={5}
          className="resize-none rounded-md border border-ink/15 bg-offwhite px-4 py-3 font-body text-sm outline-none focus-visible:ring-2 focus-visible:ring-velvet-orchid"
          placeholder="Como podemos ajudar?"
        />
      </label>
      <button
        type="submit"
        className="mt-2 rounded-md bg-velvet-orchid px-7 py-3.5 font-body text-[15px] font-semibold text-paper transition-colors hover:bg-velvet-orchid-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-velvet-orchid focus-visible:ring-offset-2"
      >
        Enviar mensagem
      </button>
    </form>
  );
}
