"use client";
import { useState, useCallback } from "react";
import { Calendar, Clock, Mail, Phone, MapPin, ChevronLeft, ChevronRight, Check, Send, Loader2 } from "lucide-react";
import { validateEmail, validatePhone } from "@/lib/utils";

/* ── CALENDAR LOGIC ── */
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const TIME_SLOTS = ["10:00 AM","11:00 AM","12:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM","6:00 PM"];
const today = new Date();

function buildCalendar(year: number, month: number) {
  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();
  return { firstDay, totalDays };
}

/* ── FORM STATE ── */
type Tab = "appointment" | "query";

export default function ContactPage() {
  const [tab, setTab] = useState<Tab>("appointment");

  // Calendar
  const [calYear, setCalYear] = useState(today.getFullYear());
  const [calMonth, setCalMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  // Appointment form
  const [appt, setAppt] = useState({ firstName:"",lastName:"",email:"",phone:"",company:"",purpose:"",notes:"" });
  const [apptErrors, setApptErrors] = useState<Record<string,string>>({});
  const [apptLoading, setApptLoading] = useState(false);
  const [apptDone, setApptDone] = useState(false);
  const [apptApiErr, setApptApiErr] = useState("");

  // Query form
  const [qry, setQry] = useState({ firstName:"",lastName:"",email:"",company:"",service:"",budget:"",message:"" });
  const [qryErrors, setQryErrors] = useState<Record<string,string>>({});
  const [qryLoading, setQryLoading] = useState(false);
  const [qryDone, setQryDone] = useState(false);
  const [qryApiErr, setQryApiErr] = useState("");

  /* Calendar helpers */
  const prevMonth = () => { if(calMonth===0){setCalMonth(11);setCalYear(y=>y-1);}else setCalMonth(m=>m-1); };
  const nextMonth = () => { if(calMonth===11){setCalMonth(0);setCalYear(y=>y+1);}else setCalMonth(m=>m+1); };
  const { firstDay, totalDays } = buildCalendar(calYear, calMonth);

  const isDatePast = useCallback((d: number) => {
    const dt = new Date(calYear, calMonth, d);
    return dt < new Date(today.getFullYear(), today.getMonth(), today.getDate());
  }, [calYear, calMonth]);
  const isWeekend = (d: number) => { const day = new Date(calYear, calMonth, d).getDay(); return day===0||day===6; };

  /* Appointment submit */
  const submitAppt = async () => {
    const errors: Record<string,string> = {};
    if(!appt.firstName.trim()) errors.firstName = "Required";
    if(!appt.lastName.trim()) errors.lastName = "Required";
    if(!validateEmail(appt.email)) errors.email = "Valid email required";
    if(!validatePhone(appt.phone)) errors.phone = "Valid phone required";
    if(!selectedDate) errors.date = "Please select a date";
    if(!selectedTime) errors.time = "Please select a time slot";
    setApptErrors(errors);
    if(Object.keys(errors).length) return;

    setApptLoading(true); setApptApiErr("");
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({ ...appt, date: selectedDate!.toISOString(), timeSlot: selectedTime }),
      });
      const data = await res.json();
      if(res.ok && data.success) { setApptDone(true); }
      else throw new Error(data.error || "Booking failed. Please try again.");
    } catch(e:unknown) {
      setApptApiErr(e instanceof Error ? e.message : "Something went wrong");
    } finally { setApptLoading(false); }
  };

  /* Query submit */
  const submitQry = async () => {
    const errors: Record<string,string> = {};
    if(!qry.firstName.trim()) errors.firstName = "Required";
    if(!qry.lastName.trim()) errors.lastName = "Required";
    if(!validateEmail(qry.email)) errors.email = "Valid email required";
    if(!qry.message.trim()) errors.message = "Please describe your goals";
    setQryErrors(errors);
    if(Object.keys(errors).length) return;

    setQryLoading(true); setQryApiErr("");
    try {
      const res = await fetch("/api/queries", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({ ...qry, source: "contact-page" }),
      });
      const data = await res.json();
      if(res.ok && data.success) { setQryDone(true); }
      else throw new Error(data.error || "Submission failed.");
    } catch(e:unknown) {
      setQryApiErr(e instanceof Error ? e.message : "Something went wrong");
    } finally { setQryLoading(false); }
  };

  return (
    <>
      <div className="min-h-screen bg-[#0B0B0B] pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">

          {/* Header */}
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#3B82F6]/20 bg-[#3B82F6]/06 mb-5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3B82F6]">Get In Touch</span>
            </div>
            <h1 className="font-heading font-bold text-[clamp(32px,5vw,64px)] text-white leading-tight mb-4">
              Let&apos;s Build Something<br /><span className="gradient-text">Remarkable</span>
            </h1>
            <p className="text-[#6B7280] max-w-md mx-auto text-base">
              Book a strategy call or send us a query — we respond within 24 hours.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: contact info */}
            <div className="flex flex-col gap-5">
              <div className="glass rounded-2xl p-7 border border-[#1A1A1A]">
                <h3 className="font-heading font-semibold text-lg text-white mb-6">Contact Info</h3>
                {[
                  { icon: Mail, label: "Email", val: "hello@grolixmedia.com", href: "mailto:hello@grolixmedia.com" },
                  { icon: Phone, label: "WhatsApp", val: `+${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/(\d{2})(\d)/, '$1 $2')}`, href: `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}` },
                  { icon: MapPin, label: "Location", val: "India · Available Globally" },
                  { icon: Clock, label: "Office Hours", val: "Mon–Sat, 10AM–7PM IST" },
                ].map(({icon: Icon, label, val, href}) => (
                  <div key={label} className="flex gap-4 mb-5 last:mb-0">
                    <div className="w-10 h-10 rounded-xl bg-[#3B82F6]/10 border border-[#3B82F6]/20 flex items-center justify-center flex-shrink-0">
                      <Icon size={18} color="#3B82F6" />
                    </div>
                    <div>
                      <div className="text-xs text-[#4B5563] uppercase tracking-wider mb-0.5">{label}</div>
                      {href ? (
                        <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined} className="text-sm text-[#D1D5DB] hover:text-[#3B82F6] transition-colors">
                          {val}
                        </a>
                      ) : (
                        <div className="text-sm text-[#D1D5DB]">{val}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="glass rounded-2xl p-6 border border-[#3B82F6]/15 bg-[#3B82F6]/04">
                <p className="text-sm text-[#9CA3AF] leading-relaxed">
                  <span className="text-white font-medium">Where Influence Meets Impact.</span> We&apos;re a data-driven agency focused on performance, scalability, and brand growth.
                </p>
              </div>
            </div>

            {/* Right: forms */}
            <div className="lg:col-span-2">
              {/* Tabs */}
              <div className="flex gap-2 mb-6 p-1 bg-[#111111] rounded-xl border border-[#1A1A1A] w-fit">
                {(["appointment","query"] as Tab[]).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`px-5 py-2.5 rounded-lg text-sm font-semibold font-heading transition-all ${
                      tab === t ? "bg-[#3B82F6] text-white shadow-lg shadow-[#3B82F6]/20" : "text-[#6B7280] hover:text-white"
                    }`}
                  >
                    {t === "appointment" ? "📅 Book Appointment" : "✉️ Send Query"}
                  </button>
                ))}
              </div>

              {/* APPOINTMENT FORM */}
              {tab === "appointment" && (
                <div className="glass rounded-2xl p-8 border border-[#1A1A1A]">
                  {apptDone ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 rounded-full bg-[#3B82F6]/15 border border-[#3B82F6]/30 flex items-center justify-center mx-auto mb-5">
                        <Check size={28} color="#3B82F6" />
                      </div>
                      <h3 className="font-heading font-bold text-2xl text-white mb-3">Appointment Confirmed! 🎉</h3>
                      <p className="text-[#9CA3AF] text-base">Check your email for a calendar invite. We&apos;ll see you at <span className="text-[#60A5FA]">{selectedDate?.toDateString()} · {selectedTime}</span></p>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-5">
                      {/* Name row */}
                      <div className="grid grid-cols-2 gap-4">
                        <Field label="First Name *" error={apptErrors.firstName}>
                          <input className="form-input" placeholder="Rahul" value={appt.firstName} onChange={e=>setAppt(p=>({...p,firstName:e.target.value}))} />
                        </Field>
                        <Field label="Last Name *" error={apptErrors.lastName}>
                          <input className="form-input" placeholder="Sharma" value={appt.lastName} onChange={e=>setAppt(p=>({...p,lastName:e.target.value}))} />
                        </Field>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <Field label="Email *" error={apptErrors.email}>
                          <input type="email" className="form-input" placeholder="rahul@brand.com" value={appt.email} onChange={e=>setAppt(p=>({...p,email:e.target.value}))} />
                        </Field>
                        <Field label="Phone / WhatsApp *" error={apptErrors.phone}>
                          <input type="tel" className="form-input" placeholder="+91 9XXXXXXXXX" value={appt.phone} onChange={e=>setAppt(p=>({...p,phone:e.target.value}))} />
                        </Field>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <Field label="Company / Brand">
                          <input className="form-input" placeholder="Your Brand" value={appt.company} onChange={e=>setAppt(p=>({...p,company:e.target.value}))} />
                        </Field>
                        <Field label="Purpose of Call">
                          <select className="form-input" value={appt.purpose} onChange={e=>setAppt(p=>({...p,purpose:e.target.value}))}>
                            <option value="">Select topic</option>
                            <option>Influencer Marketing Campaign</option>
                            <option>Talent Representation</option>
                            <option>Content Strategy</option>
                            <option>Brand Partnership</option>
                            <option>General Enquiry</option>
                          </select>
                        </Field>
                      </div>

                      {/* Calendar */}
                      <div>
                        <label className="text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-3 block">
                          Select Date * {apptErrors.date && <span className="text-red-500 normal-case tracking-normal ml-2">{apptErrors.date}</span>}
                        </label>
                        <div className="bg-[#111111] rounded-xl border border-[#1A1A1A] p-4">
                          {/* Nav */}
                          <div className="flex items-center justify-between mb-4">
                            <button onClick={prevMonth} className="p-1.5 rounded-lg hover:bg-[#1A1A1A] text-[#6B7280] hover:text-white transition-all"><ChevronLeft size={18}/></button>
                            <span className="font-heading font-semibold text-white">{MONTHS[calMonth]} {calYear}</span>
                            <button onClick={nextMonth} className="p-1.5 rounded-lg hover:bg-[#1A1A1A] text-[#6B7280] hover:text-white transition-all"><ChevronRight size={18}/></button>
                          </div>
                          {/* Day headers */}
                          <div className="grid grid-cols-7 mb-2">
                            {["Su","Mo","Tu","We","Th","Fr","Sa"].map(d=>(
                              <div key={d} className="text-center text-[10px] font-semibold uppercase tracking-wider text-[#4B5563] py-1">{d}</div>
                            ))}
                          </div>
                          {/* Days */}
                          <div className="grid grid-cols-7 gap-1">
                            {Array.from({length: firstDay}).map((_,i)=><div key={`e${i}`}/>)}
                            {Array.from({length: totalDays}).map((_,i)=>{
                              const d = i+1;
                              const past = isDatePast(d);
                              const weekend = isWeekend(d);
                              const selDt = selectedDate && new Date(calYear,calMonth,d).toDateString()===selectedDate.toDateString();
                              const isToday = new Date(calYear,calMonth,d).toDateString()===today.toDateString();
                              return (
                                <button
                                  key={d}
                                  disabled={past||weekend}
                                  onClick={()=>{ setSelectedDate(new Date(calYear,calMonth,d)); setSelectedTime(null); }}
                                  className={`h-9 w-full rounded-lg text-sm font-medium transition-all ${
                                    selDt ? "bg-[#3B82F6] text-white font-bold"
                                    : past||weekend ? "text-[#2A2A2A] cursor-not-allowed"
                                    : isToday ? "border border-[#3B82F6]/40 text-white"
                                    : "text-[#9CA3AF] hover:bg-[#1A1A1A] hover:text-white"
                                  }`}
                                >{d}</button>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* Time slots */}
                      {selectedDate && (
                        <div>
                          <label className="text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-3 block">
                            Select Time (IST) * {apptErrors.time && <span className="text-red-500 normal-case tracking-normal ml-2">{apptErrors.time}</span>}
                          </label>
                          <div className="grid grid-cols-4 gap-2">
                            {TIME_SLOTS.map(t=>(
                              <button
                                key={t}
                                onClick={()=>setSelectedTime(t)}
                                className={`py-2.5 rounded-lg text-sm font-medium border transition-all ${
                                  selectedTime===t
                                    ? "bg-[#3B82F6]/15 border-[#3B82F6] text-[#60A5FA]"
                                    : "border-[#2A2A2A] text-[#6B7280] hover:border-[#3B82F6]/40 hover:text-white"
                                }`}
                              >{t}</button>
                            ))}
                          </div>
                        </div>
                      )}

                      <Field label="Notes">
                        <textarea className="form-input resize-none h-20" placeholder="Anything specific to discuss?" value={appt.notes} onChange={e=>setAppt(p=>({...p,notes:e.target.value}))} />
                      </Field>

                      {apptApiErr && <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">{apptApiErr}</div>}

                      <button onClick={submitAppt} disabled={apptLoading} className="btn-primary w-full py-3.5 text-base disabled:opacity-60">
                        {apptLoading ? <><Loader2 size={18} className="animate-spin"/>Confirming...</> : <>Confirm Appointment <Calendar size={18}/></>}
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* QUERY FORM */}
              {tab === "query" && (
                <div className="glass rounded-2xl p-8 border border-[#1A1A1A]">
                  {qryDone ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 rounded-full bg-[#3B82F6]/15 border border-[#3B82F6]/30 flex items-center justify-center mx-auto mb-5">
                        <Check size={28} color="#3B82F6" />
                      </div>
                      <h3 className="font-heading font-bold text-2xl text-white mb-3">Query Received ✅</h3>
                      <p className="text-[#9CA3AF] text-base">We&apos;ll get back to you within <span className="text-[#60A5FA] font-semibold">24 hours</span>.</p>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-5">
                      <div className="grid grid-cols-2 gap-4">
                        <Field label="First Name *" error={qryErrors.firstName}>
                          <input className="form-input" placeholder="Priya" value={qry.firstName} onChange={e=>setQry(p=>({...p,firstName:e.target.value}))} />
                        </Field>
                        <Field label="Last Name *" error={qryErrors.lastName}>
                          <input className="form-input" placeholder="Singh" value={qry.lastName} onChange={e=>setQry(p=>({...p,lastName:e.target.value}))} />
                        </Field>
                      </div>
                      <Field label="Email *" error={qryErrors.email}>
                        <input type="email" className="form-input" placeholder="priya@brand.com" value={qry.email} onChange={e=>setQry(p=>({...p,email:e.target.value}))} />
                      </Field>
                      <div className="grid grid-cols-2 gap-4">
                        <Field label="Company / Brand">
                          <input className="form-input" placeholder="Brand Name" value={qry.company} onChange={e=>setQry(p=>({...p,company:e.target.value}))} />
                        </Field>
                        <Field label="Budget Range">
                          <select className="form-input" value={qry.budget} onChange={e=>setQry(p=>({...p,budget:e.target.value}))}>
                            <option value="">Select range</option>
                            <option>Under ₹1L</option>
                            <option>₹1L – ₹5L</option>
                            <option>₹5L – ₹20L</option>
                            <option>₹20L+</option>
                            <option>Prefer not to say</option>
                          </select>
                        </Field>
                      </div>
                      <Field label="Service Interest">
                        <select className="form-input" value={qry.service} onChange={e=>setQry(p=>({...p,service:e.target.value}))}>
                          <option value="">Select service</option>
                          <option>Influencer Marketing Campaign</option>
                          <option>Talent Management</option>
                          <option>Content Creation</option>
                          <option>Brand Partnerships</option>
                          <option>Analytics & Reporting</option>
                          <option>Full-Service Partnership</option>
                          <option>Other</option>
                        </select>
                      </Field>
                      <Field label="Your Message *" error={qryErrors.message}>
                        <textarea className="form-input resize-none h-32" placeholder="Tell us about your brand, goals, and target audience..." value={qry.message} onChange={e=>setQry(p=>({...p,message:e.target.value}))} />
                      </Field>

                      {qryApiErr && <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">{qryApiErr}</div>}

                      <button onClick={submitQry} disabled={qryLoading} className="btn-primary w-full py-3.5 text-base disabled:opacity-60">
                        {qryLoading ? <><Loader2 size={18} className="animate-spin"/>Sending...</> : <>Send Query <Send size={18}/></>}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-2 block">{label}</label>
      {children}
      {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
    </div>
  );
}
