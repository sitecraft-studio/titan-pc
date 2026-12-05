"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  CreditCard,
  Loader2,
  MapPin,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Checkbox, Label } from "@/components/ui/checkbox";
import { siteConfig } from "@/lib/site";
import { cn, formatPrice, pluralize } from "@/lib/utils";
import { useCart, useCartStore } from "@/store/cart";
import { useMounted } from "@/hooks/use-mounted";

const schema = z
  .object({
    name: z.string().min(2, "Укажите имя и фамилию"),
    phone: z
      .string()
      .min(10, "Укажите телефон")
      .regex(/^[\d\s()+\-]+$/, "Телефон может содержать только цифры и символы + ( ) -"),
    email: z.string().email("Укажите корректный e-mail"),
    city: z.string().min(2, "Укажите город"),
    delivery: z.enum(["courier", "pickup"]),
    address: z.string().optional(),
    payment: z.enum(["card", "cash", "installment"]),
    comment: z.string().max(500, "Не более 500 символов").optional(),
    agree: z.boolean().refine((value) => value === true, {
      message: "Подтвердите согласие с условиями",
    }),
  })
  .superRefine((data, ctx) => {
    if (data.delivery === "courier" && !data.address?.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["address"],
        message: "Укажите улицу, дом и квартиру",
      });
    }
  });

type CheckoutValues = z.infer<typeof schema>;

const deliveryOptions = [
  {
    value: "courier" as const,
    title: "Курьером",
    description: "По СПб — в день заказа, по России — от 2 дней",
    price: "от 990 ₽",
    icon: Truck,
  },
  {
    value: "pickup" as const,
    title: "Самовывоз",
    description: "Лиговский пр., 74 — шоурум на 2 этаже",
    price: "Бесплатно",
    icon: MapPin,
  },
];

const paymentOptions = [
  {
    value: "card" as const,
    title: "Картой онлайн",
    description: "СБП, Visa, Mastercard, МИР",
    icon: CreditCard,
  },
  {
    value: "cash" as const,
    title: "При получении",
    description: "Наличными или картой курьеру",
    icon: Wallet,
  },
  {
    value: "installment" as const,
    title: "Рассрочка 0%",
    description: "До 24 месяцев без переплат",
    icon: ShieldCheck,
  },
];

interface SuccessState {
  orderNumber: string;
  total: number;
  email: string;
  name: string;
  delivery: "courier" | "pickup";
  payment: string;
}

export function CheckoutForm() {
  const mounted = useMounted();
  const { lines, count, subtotal, discount, delivery, total } = useCart();
  const clear = useCartStore((state) => state.clear);
  const [success, setSuccess] = useState<SuccessState | null>(null);

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      city: "Санкт-Петербург",
      delivery: "courier",
      address: "",
      payment: "card",
      comment: "",
      agree: false,
    },
  });

  const deliveryMethod = watch("delivery");
  const paymentMethod = watch("payment");

  if (!mounted) {
    return (
      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="h-[560px] animate-pulse rounded-3xl border border-white/[0.06] bg-surface/60" />
        <div className="h-[380px] animate-pulse rounded-3xl border border-white/[0.06] bg-surface/60" />
      </div>
    );
  }

  if (success) {
    return (
      <div className="mx-auto max-w-2xl">
        <div className="relative overflow-hidden rounded-3xl border border-success/20 bg-surface/70 p-6 text-center sm:p-10">
          <div className="pointer-events-none absolute -top-24 left-1/2 size-72 -translate-x-1/2 rounded-full bg-success/15 blur-[100px]" />
          <span className="relative mx-auto grid size-16 place-items-center rounded-2xl border border-success/30 bg-success/15 text-success">
            <CheckCircle2 className="size-8" />
          </span>
          <h2 className="relative mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
            Заказ оформлен
          </h2>
          <p className="relative mt-2 text-sm leading-relaxed text-muted">
            Спасибо, {success.name.split(" ")[0]}! Мы отправили подтверждение на{" "}
            <span className="font-medium text-white">{success.email}</span>. Менеджер
            свяжется с вами в течение 15 минут в рабочее время.
          </p>

          <div className="relative mx-auto mt-6 grid max-w-md gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 text-left text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted">Номер заказа</span>
              <span className="font-semibold text-white">{success.orderNumber}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted">Сумма</span>
              <span className="font-semibold text-white">{formatPrice(success.total)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted">Получение</span>
              <span className="font-semibold text-white">
                {success.delivery === "courier" ? "Курьером" : "Самовывоз"}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted">Оплата</span>
              <span className="font-semibold text-white">
                {paymentOptions.find((option) => option.value === success.payment)?.title}
              </span>
            </div>
          </div>

          <div className="relative mt-7 flex flex-wrap justify-center gap-2">
            <Button asChild size="lg">
              <Link href="/catalog">
                Вернуться в каталог
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/">На главную</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-surface/40 px-6 py-20 text-center">
        <span className="grid size-16 place-items-center rounded-2xl border border-white/[0.08] bg-white/[0.03]">
          <ShoppingBag className="size-7 text-muted" strokeWidth={1.5} />
        </span>
        <h2 className="mt-5 font-display text-xl font-bold text-white">
          Нечего оформлять
        </h2>
        <p className="mt-2 max-w-md text-sm text-muted">
          Сначала добавьте товары в корзину — готовые ПК, комплектующие или сборку из
          конфигуратора.
        </p>
        <Button asChild className="mt-6">
          <Link href="/catalog">Перейти в каталог</Link>
        </Button>
      </div>
    );
  }

  const onSubmit = async (values: CheckoutValues) => {
    await new Promise((resolve) => setTimeout(resolve, 900));
    const snapshotTotal = total;
    setSuccess({
      orderNumber: `PZ-${String(Date.now()).slice(-6)}`,
      total: snapshotTotal,
      email: values.email,
      name: values.name,
      delivery: values.delivery,
      payment: values.payment,
    });
    clear();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid items-start gap-6 lg:grid-cols-[1fr_380px]"
      noValidate
    >
      <div className="flex flex-col gap-5">
        <section className="rounded-3xl border border-white/[0.08] bg-surface/60 p-5 sm:p-6">
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-lg bg-accent/15 text-xs font-bold text-accent">
              1
            </span>
            <h2 className="font-display text-lg font-bold text-white">Контактные данные</h2>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="name" className="mb-2 block text-xs text-white/80">
                Имя и фамилия <span className="text-accent">*</span>
              </Label>
              <Input
                id="name"
                placeholder="Иван Петров"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                {...register("name")}
              />
              {errors.name && (
                <p className="mt-1.5 text-[0.7rem] text-danger">{errors.name.message}</p>
              )}
            </div>
            <div>
              <Label htmlFor="phone" className="mb-2 block text-xs text-white/80">
                Телефон <span className="text-accent">*</span>
              </Label>
              <Input
                id="phone"
                placeholder="+7 (999) 123-45-67"
                autoComplete="tel"
                inputMode="tel"
                aria-invalid={Boolean(errors.phone)}
                {...register("phone")}
              />
              {errors.phone && (
                <p className="mt-1.5 text-[0.7rem] text-danger">{errors.phone.message}</p>
              )}
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="email" className="mb-2 block text-xs text-white/80">
                E-mail <span className="text-accent">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                {...register("email")}
              />
              {errors.email && (
                <p className="mt-1.5 text-[0.7rem] text-danger">{errors.email.message}</p>
              )}
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-white/[0.08] bg-surface/60 p-5 sm:p-6">
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-lg bg-accent/15 text-xs font-bold text-accent">
              2
            </span>
            <h2 className="font-display text-lg font-bold text-white">Доставка</h2>
          </div>

          <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {deliveryOptions.map((option) => {
              const active = deliveryMethod === option.value;
              return (
                <label
                  key={option.value}
                  className={cn(
                    "relative cursor-pointer rounded-2xl border p-4 transition-all",
                    active
                      ? "border-accent/50 bg-accent/[0.07] shadow-glow-sm"
                      : "border-white/[0.08] bg-white/[0.02] hover:border-white/20",
                  )}
                >
                  <input
                    type="radio"
                    value={option.value}
                    className="sr-only"
                    {...register("delivery")}
                  />
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={cn(
                        "grid size-9 place-items-center rounded-xl border",
                        active
                          ? "border-accent/30 bg-accent/15 text-accent"
                          : "border-white/10 bg-white/[0.03] text-muted",
                      )}
                    >
                      <option.icon className="size-4" />
                    </span>
                    <span className="rounded-md bg-white/[0.05] px-2 py-0.5 text-[0.65rem] font-semibold text-white/70">
                      {option.price}
                    </span>
                  </div>
                  <div className="mt-3 text-sm font-semibold text-white">{option.title}</div>
                  <div className="mt-1 text-[0.7rem] leading-relaxed text-muted">
                    {option.description}
                  </div>
                </label>
              );
            })}
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="city" className="mb-2 block text-xs text-white/80">
                Город <span className="text-accent">*</span>
              </Label>
              <Input
                id="city"
                placeholder="Санкт-Петербург"
                autoComplete="address-level2"
                aria-invalid={Boolean(errors.city)}
                {...register("city")}
              />
              {errors.city && (
                <p className="mt-1.5 text-[0.7rem] text-danger">{errors.city.message}</p>
              )}
            </div>
            {deliveryMethod === "courier" && (
              <div>
                <Label htmlFor="address" className="mb-2 block text-xs text-white/80">
                  Адрес <span className="text-accent">*</span>
                </Label>
                <Input
                  id="address"
                  placeholder="ул. Лиговский пр., 74, кв. 12"
                  autoComplete="street-address"
                  aria-invalid={Boolean(errors.address)}
                  {...register("address")}
                />
                {errors.address && (
                  <p className="mt-1.5 text-[0.7rem] text-danger">{errors.address.message}</p>
                )}
              </div>
            )}
          </div>
        </section>

        <section className="rounded-3xl border border-white/[0.08] bg-surface/60 p-5 sm:p-6">
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-lg bg-accent/15 text-xs font-bold text-accent">
              3
            </span>
            <h2 className="font-display text-lg font-bold text-white">Оплата</h2>
          </div>

          <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
            {paymentOptions.map((option) => {
              const active = paymentMethod === option.value;
              return (
                <label
                  key={option.value}
                  className={cn(
                    "cursor-pointer rounded-2xl border p-4 transition-all",
                    active
                      ? "border-accent/50 bg-accent/[0.07]"
                      : "border-white/[0.08] bg-white/[0.02] hover:border-white/20",
                  )}
                >
                  <input
                    type="radio"
                    value={option.value}
                    className="sr-only"
                    {...register("payment")}
                  />
                  <span
                    className={cn(
                      "grid size-9 place-items-center rounded-xl border",
                      active
                        ? "border-accent/30 bg-accent/15 text-accent"
                        : "border-white/10 bg-white/[0.03] text-muted",
                    )}
                  >
                    <option.icon className="size-4" />
                  </span>
                  <div className="mt-3 text-sm font-semibold text-white">{option.title}</div>
                  <div className="mt-1 text-[0.7rem] leading-relaxed text-muted">
                    {option.description}
                  </div>
                </label>
              );
            })}
          </div>

          <div className="mt-4">
            <Label htmlFor="comment" className="mb-2 block text-xs text-white/80">
              Комментарий к заказу
            </Label>
            <Textarea
              id="comment"
              placeholder="Удобное время доставки, пожелания по сборке…"
              {...register("comment")}
            />
            {errors.comment && (
              <p className="mt-1.5 text-[0.7rem] text-danger">{errors.comment.message}</p>
            )}
          </div>
        </section>

        <div>
          <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-muted">
            <Controller
              name="agree"
              control={control}
              render={({ field }) => (
                <Checkbox
                  checked={field.value}
                  onCheckedChange={(checked) => field.onChange(checked === true)}
                  className="mt-0.5"
                />
              )}
            />
            <span>
              Согласен с{" "}
              <Link href="/#delivery" className="text-accent hover:underline">
                условиями доставки
              </Link>{" "}
              и{" "}
              <Link href="/#warranty" className="text-accent hover:underline">
                гарантии
              </Link>
              , а также на обработку персональных данных.
            </span>
          </label>
          {errors.agree && (
            <p className="mt-1.5 text-[0.7rem] text-danger">{errors.agree.message}</p>
          )}
        </div>
      </div>

      <aside className="lg:sticky lg:top-24">
        <div className="rounded-3xl border border-white/[0.08] bg-surface/70 p-5 backdrop-blur-xl sm:p-6">
          <h2 className="font-display text-lg font-bold text-white">Ваш заказ</h2>
          <p className="mt-1 text-xs text-muted">
            {count} {pluralize(count, "товар", "товара", "товаров")}
          </p>

          <div className="mt-4 flex max-h-64 flex-col gap-3 overflow-y-auto pr-1">
            {lines.map((line) => (
              <div key={line.productId} className="flex items-center gap-3">
                <span className="relative size-12 shrink-0 overflow-hidden rounded-lg border border-white/[0.06] bg-[#0C0C14]">
                  <Image
                    src={line.product.image}
                    alt={line.product.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-1 text-xs font-medium text-white">
                    {line.product.name}
                  </span>
                  <span className="text-[0.65rem] text-muted">
                    {line.quantity} × {formatPrice(line.product.price)}
                  </span>
                </span>
                <span className="shrink-0 text-xs font-semibold text-white">
                  {formatPrice(line.product.price * line.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-col gap-2 border-t border-white/[0.08] pt-4 text-sm">
            <div className="flex items-center justify-between text-muted">
              <span>Товары</span>
              <span className="font-medium text-white">{formatPrice(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex items-center justify-between text-success">
                <span>Скидка</span>
                <span className="font-medium">−{formatPrice(discount)}</span>
              </div>
            )}
            <div className="flex items-center justify-between text-muted">
              <span>Доставка</span>
              <span className="font-medium text-white">
                {delivery === 0 ? "Бесплатно" : formatPrice(delivery)}
              </span>
            </div>
            <div className="mt-1 flex items-baseline justify-between border-t border-white/[0.08] pt-3">
              <span className="text-base font-semibold text-white">Итого</span>
              <span className="font-display text-2xl font-bold text-white">
                {formatPrice(total)}
              </span>
            </div>
          </div>

          <Button type="submit" size="lg" className="mt-5 w-full" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Оформляем…
              </>
            ) : (
              <>
                Подтвердить заказ
                <ArrowRight className="size-4" />
              </>
            )}
          </Button>

          <p className="mt-3 text-center text-[0.65rem] leading-relaxed text-muted">
            Нажимая кнопку, вы подтверждаете заказ. Оплата — после проверки менеджером.
          </p>

          <div className="mt-5 grid gap-2 border-t border-white/[0.07] pt-4 text-[0.7rem] text-muted">
            <span className="flex items-center gap-2">
              <Check className="size-3.5 text-accent" />
              Сборка и 48-часовой тест включены
            </span>
            <span className="flex items-center gap-2">
              <PackageCheck className="size-3.5 text-accent" />
              Проверка комплектации перед отправкой
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="size-3.5 text-accent" />
              Гарантия {siteConfig.warrantyYears} года и чек
            </span>
          </div>
        </div>
      </aside>
    </form>
  );
}
