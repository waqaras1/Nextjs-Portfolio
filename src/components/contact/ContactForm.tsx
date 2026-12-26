'use client';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import * as z from 'zod';

const COUNTRY_CODES = [
  { code: '+1', label: 'US/CA (+1)', example: '(555) 123-4567' },
  { code: '+44', label: 'UK (+44)', example: '7XXX XXXXXX' },
  { code: '+92', label: 'PK (+92)', example: '3XX XXXXXXX' },
  { code: '+971', label: 'UAE (+971)', example: '5X XXX XXXX' },
  { code: '+966', label: 'SA (+966)', example: '5X XXX XXXX' },
  { code: '+61', label: 'AU (+61)', example: '4XX XXX XXX' },
  { code: '+49', label: 'DE (+49)', example: '15XX XXXXXXX' },
  { code: '+33', label: 'FR (+33)', example: '6 XX XX XX XX' },
  { code: '+90', label: 'TR (+90)', example: '5XX XXX XX XX' },
  { code: '+39', label: 'IT (+39)', example: '3XX XXX XXXX' },
  { code: '+34', label: 'ES (+34)', example: '6XX XX XX XX' },
  { code: '+31', label: 'NL (+31)', example: '6 XXXXXXXX' },
  { code: '+972', label: 'IL (+972)', example: '5X XXX XXXX' },
  { code: '+91', label: 'IN (+91)', example: 'XXXXX XXXXX' },
  { code: '+60', label: 'MY (+60)', example: '1X-XXX XXXX' },
  { code: '+65', label: 'SG (+65)', example: 'XXXX XXXX' },
  { code: '+27', label: 'ZA (+27)', example: 'XX XXX XXXX' },
  { code: '+234', label: 'NG (+234)', example: 'XXX XXX XXXX' },
  { code: '+20', label: 'EG (+20)', example: '1X XXXX XXXX' },
  { code: '+55', label: 'BR (+55)', example: '(XX) XXXXX-XXXX' },
] as const;

const contactFormSchema = z.object({
  name: z.string().min(2, {
    message: 'Name must be at least 2 characters.',
  }),
  email: z.string().email({
    message: 'Please enter a valid email address.',
  }),
  countryCode: z.string().min(1),
  phone: z
    .string()
    .transform((v) => v.trim())
    .refine((v) => /^[0-9][\d\s\-().]{5,17}[0-9]$/.test(v), {
      message: 'Please enter a valid phone number without the country code.',
    })
    .refine((v) => v.replace(/[\s\-().]/g, '').length >= 7, {
      message: 'Phone number is too short.',
    })
    .refine((v) => v.replace(/[\s\-().]/g, '').length <= 14, {
      message: 'Phone number is too long.',
    }),
  message: z
    .string()
    .min(10, {
      message: 'Message must be at least 10 characters.',
    })
    .max(1000, {
      message: 'Message must not exceed 1000 characters.',
    }),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const inputClassName =
  'h-10 rounded-lg border-black/[0.11] bg-[#FFFFFF] text-[#09090B] placeholder:text-zinc-400 focus-visible:border-zinc-950 focus-visible:ring-0 dark:border-white/[0.11] dark:bg-[#111113] dark:text-[#FAFAFA] dark:placeholder:text-zinc-500 dark:focus-visible:border-white';

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      countryCode: '+1',
      phone: '',
      message: '',
    },
  });

  const selectedCountry = COUNTRY_CODES.find(
    (c) => c.code === form.watch('countryCode'),
  );

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    setStatus('idle');
    setErrorMessage('');

    const phone = `${data.countryCode}${data.phone.replace(/[\s\-().]/g, '')}`;

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone,
          message: data.message,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        toast.success('Message sent successfully!');
        form.reset();
        setStatus('success');
      } else {
        const err =
          result.error || 'Failed to send message. Please try again.';
        toast.error(err);
        setErrorMessage(err);
        setStatus('error');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      const err = 'Something went wrong. Please try again later.';
      toast.error(err);
      setErrorMessage(err);
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="border-t border-black/[0.09] pt-6 dark:border-white/[0.09]">
      <p className="font-mono text-[11px] tracking-[0.14em] text-zinc-500 uppercase dark:text-zinc-400">
        Send a Message
      </p>

      <div className="mt-5">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                      Name
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Your full name"
                        className={inputClassName}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                      Phone
                    </FormLabel>
                    <FormControl>
                      <div className="flex">
                        <FormField
                          control={form.control}
                          name="countryCode"
                          render={({ field: codeField }) => (
                            <Select
                              value={codeField.value}
                              onValueChange={codeField.onChange}
                            >
                              <SelectTrigger
                                className="h-10 w-[108px] shrink-0 rounded-l-lg rounded-r-none border-r-0 border-black/[0.11] bg-[#FFFFFF] font-mono text-xs focus:ring-0 dark:border-white/[0.11] dark:bg-[#111113]"
                                aria-label="Country code"
                              >
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {COUNTRY_CODES.map((c) => (
                                  <SelectItem key={c.code} value={c.code}>
                                    {c.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          )}
                        />
                        <Input
                          className={`${inputClassName} rounded-l-none`}
                          placeholder={
                            selectedCountry?.example ?? '(555) 123-4567'
                          }
                          inputMode="tel"
                          autoComplete="tel-national"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Email
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="you@company.com"
                      type="email"
                      className={inputClassName}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Message
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Share your role details, product brief, or approval timeline..."
                      className="min-h-[132px] resize-none rounded-lg border-black/[0.11] bg-[#FFFFFF] text-[#09090B] placeholder:text-zinc-400 focus-visible:border-zinc-950 focus-visible:ring-0 dark:border-white/[0.11] dark:bg-[#111113] dark:text-[#FAFAFA] dark:placeholder:text-zinc-500 dark:focus-visible:border-white"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary inline-flex h-10 cursor-pointer items-center gap-2 rounded-full px-5 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send className="size-3.5" strokeWidth={2} />
                  <span>Send message</span>
                </>
              )}
            </button>

            {status === 'success' && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-lg border border-black/[0.1] bg-[#FFFFFF] p-4 text-sm text-[#09090B] dark:border-white/[0.12] dark:bg-[#111113] dark:text-[#FAFAFA]"
              >
                <CheckCircle2
                  className="mt-0.5 size-4 shrink-0"
                  strokeWidth={2}
                />
                <span>
                  Message sent. I&apos;ll get back to you within 24 hours.
                </span>
              </div>
            )}

            {status === 'error' && errorMessage && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-lg border border-red-300/60 bg-red-50/70 p-4 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-950/30 dark:text-red-300"
              >
                <AlertCircle
                  className="mt-0.5 size-4 shrink-0"
                  strokeWidth={2}
                />
                <span>{errorMessage}</span>
              </div>
            )}
          </form>
        </Form>
      </div>
    </div>
  );
}
