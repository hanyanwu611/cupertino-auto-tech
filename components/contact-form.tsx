"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Phone, CheckCircle } from "lucide-react";

const SERVICE_OPTIONS = [
  "Oil Change & Routine Maintenance",
  "Brake Service & Inspection",
  "Engine Diagnostics & Check-Engine Light",
  "Pre-Purchase Inspection",
  "Cooling System & Radiator",
  "Suspension & Steering",
  "Battery & Electrical",
  "Tire Service & Rotation",
  "Other",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          phone: data.get("phone"),
          email: data.get("email"),
          vehicleYear: data.get("vehicleYear"),
          vehicleMake: data.get("vehicleMake"),
          vehicleModel: data.get("vehicleModel"),
          serviceType: data.get("serviceType"),
          preferredDay: data.get("preferredDay"),
          message: data.get("message"),
        }),
      });

      if (res.ok) {
        setSubmitted(true);
      }
    } catch {
      // silently fail for demo
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="text-center py-12">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h3 className="font-serif text-2xl font-semibold text-navy mb-2">
          Request Received
        </h3>
        <p className="text-navy/70 mb-6">
          We&apos;ll get back to you shortly. For immediate assistance:
        </p>
        <a
          href="tel:+14087778579"
          className="inline-flex items-center gap-2 text-gold font-semibold text-lg hover:underline"
        >
          <Phone className="w-5 h-5" />
          (408) 777-8579
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="name" className="text-navy/80 text-sm">
            Name *
          </Label>
          <Input
            id="name"
            name="name"
            required
            placeholder="Your name"
            className="bg-white border-cream-dark focus:border-navy"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="phone" className="text-navy/80 text-sm">
            Phone *
          </Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="(408) 555-1234"
            className="bg-white border-cream-dark focus:border-navy"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="email" className="text-navy/80 text-sm">
          Email
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="you@example.com"
          className="bg-white border-cream-dark focus:border-navy"
        />
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="vehicleYear" className="text-navy/80 text-sm">
            Year
          </Label>
          <Input
            id="vehicleYear"
            name="vehicleYear"
            placeholder="2020"
            className="bg-white border-cream-dark focus:border-navy"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="vehicleMake" className="text-navy/80 text-sm">
            Make
          </Label>
          <Input
            id="vehicleMake"
            name="vehicleMake"
            placeholder="Honda"
            className="bg-white border-cream-dark focus:border-navy"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="vehicleModel" className="text-navy/80 text-sm">
            Model
          </Label>
          <Input
            id="vehicleModel"
            name="vehicleModel"
            placeholder="Civic"
            className="bg-white border-cream-dark focus:border-navy"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="serviceType" className="text-navy/80 text-sm">
          Service Needed
        </Label>
        <select
          id="serviceType"
          name="serviceType"
          className="w-full h-10 rounded-lg border border-cream-dark bg-white px-3 text-sm text-navy focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20"
        >
          <option value="">Select a service...</option>
          {SERVICE_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="preferredDay" className="text-navy/80 text-sm">
          Preferred Day
        </Label>
        <Input
          id="preferredDay"
          name="preferredDay"
          type="date"
          className="bg-white border-cream-dark focus:border-navy"
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="message" className="text-navy/80 text-sm">
          Additional Details
        </Label>
        <Textarea
          id="message"
          name="message"
          rows={3}
          placeholder="Tell us about the issue or service you need..."
          className="bg-white border-cream-dark focus:border-navy resize-none"
        />
      </div>

      <Button
        type="submit"
        disabled={submitting}
        className="w-full bg-navy text-cream hover:bg-navy-light h-12 text-base font-semibold"
      >
        {submitting ? "Sending..." : "Request Appointment"}
      </Button>

      <div className="text-center pt-2">
        <p className="text-navy/60 text-sm">Or just call us directly</p>
        <a
          href="tel:+14087778579"
          className="inline-flex items-center gap-2 text-navy font-semibold text-lg hover:text-gold transition-colors mt-1"
        >
          <Phone className="w-5 h-5" />
          (408) 777-8579
        </a>
      </div>
    </form>
  );
}
