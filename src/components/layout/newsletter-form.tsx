"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

    if (!valid) {
      toast.error("Проверьте email", {
        description: "Похоже, в адресе опечатка.",
      });
      return;
    }

    setDone(true);
    toast.success("Вы подписаны", {
      description: "Пришлём промокод на первый заказ и анонсы дропов.",
    });
  };

  if (done) {
    return (
      <div className="flex items-center gap-2.5 rounded-xl border border-success/25 bg-success/[0.07] px-4 py-3 text-sm text-success">
        <Check className="size-4 shrink-0" />
        Готово — проверьте почту
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-2 sm:flex-row">
      <Input
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Ваш email"
        aria-label="Email для подписки"
        className="h-11 flex-1"
      />
      <Button type="submit" size="sm" className="h-11 shrink-0 px-5">
        Подписаться
        <ArrowRight className="size-3.5" />
      </Button>
    </form>
  );
}
