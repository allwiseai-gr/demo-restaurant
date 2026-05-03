"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CalendarDays, Users, Clock, CheckCircle2 } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Παρακαλώ εισάγετε το ονοματεπώνυμό σας"),
  phone: z.string().min(10, "Παρακαλώ εισάγετε έγκυρο τηλέφωνο"),
  email: z.string().email("Παρακαλώ εισάγετε έγκυρο email").optional().or(z.literal("")),
  date: z.string().min(1, "Παρακαλώ επιλέξτε ημερομηνία"),
  time: z.string().min(1, "Παρακαλώ επιλέξτε ώρα"),
  guests: z.string().min(1, "Παρακαλώ επιλέξτε αριθμό ατόμων"),
  notes: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const timeSlots = Array.from({ length: 23 }, (_, i) => {
  const hour = Math.floor(i / 2) + 12;
  const min = i % 2 === 0 ? "00" : "30";
  if (hour > 23) return null;
  return `${hour}:${min}`;
}).filter(Boolean) as string[];

const today = new Date().toISOString().split("T")[0];

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  async function onSubmit(data: FormData) {
    setError("");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Server error");
      setSubmitted(true);
    } catch {
      setError("Κάτι πήγε στραβά. Παρακαλώ καλέστε μας στο 26710 800002.");
    }
  }

  if (submitted) {
    return (
      <section id="booking" className="py-24 bg-[#2C1810]">
        <div className="max-w-lg mx-auto px-6 text-center">
          <CheckCircle2 className="w-16 h-16 text-[#CA8A04] mx-auto mb-6" />
          <h3
            className="text-white text-3xl font-bold mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Η κράτησή σας ελήφθη!
          </h3>
          <p className="text-white/70 text-base leading-relaxed">
            Θα επικοινωνήσουμε μαζί σας σύντομα για επιβεβαίωση.
            <br />
            Σας περιμένουμε στο Λιθόστρωτο! 🧿
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="py-16 sm:py-24 bg-[#2C1810]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
          <div className="text-white">
            <p className="text-[#CA8A04] text-sm font-medium tracking-[0.25em] uppercase mb-4">
              Κράτηση Τραπεζιού
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold leading-tight mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Κλείσε θέση
              <br />
              <em className="text-[#C2622A] not-italic">αυτό το καλοκαίρι</em>
            </h2>
            <p className="text-white/60 text-base leading-relaxed mb-8">
              Το καλοκαίρι στο Λιθόστρωτο έρχεται γρήγορα. Εξασφάλισε το
              τραπέζι σου και απόλαυσε αυθεντικές Κεφαλονίτικες γεύσεις με
              φόντο την παλιά πόλη.
            </p>

            <div className="space-y-4">
              {[
                { icon: CalendarDays, text: "Ανοιχτά καθημερινά · Μεσημέρι & Βράδυ" },
                { icon: Clock, text: "Κρατήσεις: 12:00 – 23:00" },
                { icon: Users, text: "Μέχρι 12 άτομα ανά κράτηση" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-white/70">
                  <Icon size={18} className="text-[#CA8A04] shrink-0" />
                  <span className="text-sm">{text}</span>
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="bg-[#FAF5ED] rounded-2xl p-5 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <Label htmlFor="name" className="text-[#2C1810] text-sm font-medium mb-1.5 block">
                  Ονοματεπώνυμο *
                </Label>
                <Input
                  id="name"
                  placeholder="Γιώργης Παπαδόπουλος"
                  className="bg-white border-[#D4C4A8] focus-visible:ring-[#C2622A]"
                  {...register("name")}
                />
                {errors.name && (
                  <p className="text-red-600 text-xs mt-1">{errors.name.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="phone" className="text-[#2C1810] text-sm font-medium mb-1.5 block">
                  Τηλέφωνο *
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="69XXXXXXXX"
                  className="bg-white border-[#D4C4A8] focus-visible:ring-[#C2622A]"
                  {...register("phone")}
                />
                {errors.phone && (
                  <p className="text-red-600 text-xs mt-1">{errors.phone.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="email" className="text-[#2C1810] text-sm font-medium mb-1.5 block">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="yourname@email.com"
                  className="bg-white border-[#D4C4A8] focus-visible:ring-[#C2622A]"
                  {...register("email")}
                />
              </div>

              <div>
                <Label htmlFor="date" className="text-[#2C1810] text-sm font-medium mb-1.5 block">
                  Ημερομηνία *
                </Label>
                <Input
                  id="date"
                  type="date"
                  min={today}
                  className="bg-white border-[#D4C4A8] focus-visible:ring-[#C2622A]"
                  {...register("date")}
                />
                {errors.date && (
                  <p className="text-red-600 text-xs mt-1">{errors.date.message}</p>
                )}
              </div>

              <div>
                <Label className="text-[#2C1810] text-sm font-medium mb-1.5 block">
                  Ώρα *
                </Label>
                <Select onValueChange={(v) => setValue("time", v as string)}>
                  <SelectTrigger className="bg-white border-[#D4C4A8] focus:ring-[#C2622A]">
                    <SelectValue placeholder="Επιλέξτε ώρα" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.time && (
                  <p className="text-red-600 text-xs mt-1">{errors.time.message}</p>
                )}
              </div>

              <div className="col-span-2">
                <Label className="text-[#2C1810] text-sm font-medium mb-1.5 block">
                  Αριθμός ατόμων *
                </Label>
                <Select onValueChange={(v) => setValue("guests", v as string)}>
                  <SelectTrigger className="bg-white border-[#D4C4A8] focus:ring-[#C2622A]">
                    <SelectValue placeholder="Πόσα άτομα;" />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                      <SelectItem key={n} value={String(n)}>
                        {n} {n === 1 ? "άτομο" : "άτομα"}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.guests && (
                  <p className="text-red-600 text-xs mt-1">{errors.guests.message}</p>
                )}
              </div>

              <div className="col-span-2">
                <Label htmlFor="notes" className="text-[#2C1810] text-sm font-medium mb-1.5 block">
                  Ιδιαίτερες σημειώσεις
                </Label>
                <Textarea
                  id="notes"
                  placeholder="Αλλεργίες, ειδικές απαιτήσεις, γενέθλια..."
                  rows={3}
                  className="bg-white border-[#D4C4A8] focus-visible:ring-[#C2622A] resize-none"
                  {...register("notes")}
                />
              </div>
            </div>

            {error && (
              <p className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">{error}</p>
            )}

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#C2622A] hover:bg-[#A84E1E] text-white py-3 rounded-full font-semibold text-base transition-colors duration-200 cursor-pointer"
            >
              {isSubmitting ? "Αποστολή..." : "Κλείσε Τραπέζι"}
            </Button>

            <p className="text-center text-[#7A5C4A] text-xs">
              Ή καλέστε μας στο{" "}
              <a href="tel:+302671080002" className="font-semibold hover:text-[#C2622A] transition-colors cursor-pointer">
                26710 800002
              </a>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
