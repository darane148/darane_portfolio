import React, { useState } from 'react';
import { ChevronRight, Calendar, X, Check, Film, Quote, Sparkles, Phone, MessageCircle, Mail, Instagram, Linkedin, Zap, Globe, Brain } from 'lucide-react';
import { Reveal } from './Reveal';

interface SectionOneProps {
  onOpenConsultation?: () => void;
}

const PORTRAIT_SRC = '/darane.png';
const PORTRAIT_FALLBACK = 'https://raw.githubusercontent.com/darane148/video-/main/Screenshot%202026-08-03%20182133.png';

export const SectionOne: React.FC<SectionOneProps> = ({ onOpenConsultation }) => {
  const [imgSrc, setImgSrc] = useState<string>(PORTRAIT_SRC);
  const [showBooking, setShowBooking] = useState(false);
  const [booked, setBooked] = useState(false);
  const [selectedTime, setSelectedTime] = useState('Tomorrow at 10:00 AM');

  const directorCategories = [
    '/ FEATURE FILMS',
    '/ ADVERTISEMENT DIRECTOR',
    '/ VISUAL DIRECTION',
    '/ SCREENPLAY & CONCEPT',
  ];

  const [bookingName, setBookingName] = useState('');
  const [bookingPhone, setBookingPhone] = useState('');
  const [isBookingSubmitting, setIsBookingSubmitting] = useState(false);

  const handleBookClick = () => {
    setShowBooking(true);
  };

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (bookingName && bookingPhone) {
      setIsBookingSubmitting(true);
      try {
        await fetch('https://formsubmit.co/ajax/daraneshivakumar@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: JSON.stringify({
            'Booking Name': bookingName,
            'Phone Number': bookingPhone,
            'Preferred Time': selectedTime,
            _subject: `New Pitch Booking Session from ${bookingName} (${bookingPhone})`,
            _template: 'table',
          }),
        });
      } catch (err) {
        console.error('Booking submission error:', err);
      } finally {
        setIsBookingSubmitting(false);
        setBooked(true);
        setTimeout(() => {
          setBooked(false);
          setShowBooking(false);
          setBookingName('');
          setBookingPhone('');
        }, 3000);
      }
    }
  };

  return (
    <>
      <div className="relative z-10 w-full pt-20 sm:pt-24 pb-12 px-5 sm:px-8 md:px-12 flex flex-col justify-between max-w-7xl mx-auto h-full my-auto overflow-y-auto scrollbar-none">
        {/* Top row */}
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between w-full">
          {/* Left - Cinema Specializations */}
          <div className="flex flex-col gap-2">
            {directorCategories.map((cat, i) => (
              <Reveal key={cat} delay={150 + i * 120}>
                <div className="font-mono text-xs uppercase tracking-[0.15em] text-white/90 drop-shadow-md flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/60"></span>
                  {cat}
                </div>
              </Reveal>
            ))}
          </div>

          {/* Right - Welcoming Quote */}
          <Reveal delay={300}>
            <div className="max-w-md glass-panel p-5 rounded-2xl sm:text-right">
              <div className="flex items-center gap-1.5 text-white/70 mb-1 sm:justify-end">
                <Quote size={14} />
                <span className="font-mono text-[10px] uppercase tracking-[0.15em]">Director's Quote</span>
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-white drop-shadow-md font-medium">
                யாதென அறியாமல் தொட்டு,
                <br />
                யாதுமாகி அழிந்து,
                <br />
                யாம் யாரென மீண்டெழுந்து வாழ்
              </p>
            </div>
          </Reveal>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between w-full mt-12 md:mt-0">
          {/* Left Column - Headline */}
          <div className="flex flex-col items-start">
            <Reveal delay={150}>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/30 glass-badge px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-white">
                <Sparkles size={12} className="text-white" />
                <span>Advertisement Director &amp; Filmmaker in Erode</span>
              </div>
            </Reveal>

            <Reveal delay={250}>
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white drop-shadow-xl max-w-2xl leading-tight">
                Darane Shivanganam — Advertisement Director &amp; Filmmaker
              </h1>
            </Reveal>

            <Reveal delay={350}>
              <p className="mt-3 text-white/80 font-mono text-xs sm:text-sm uppercase tracking-[0.15em] drop-shadow-md">
                Commercial Video Production • Brand Films • Social Media Reels • Storyboard &amp; Script Writing
              </p>
            </Reveal>
          </div>

          {/* Right Column - Glass Contact Card */}
          <Reveal delay={420}>
            <div className="flex flex-col gap-3 rounded-2xl glass-card p-4 shadow-2xl max-w-sm">
                <div className="flex items-center gap-4">
                  <div className="h-24 w-20 rounded-xl overflow-hidden bg-white/10 shadow-inner border border-white/20 shrink-0">
                    <img
                      src={imgSrc}
                      onError={() => setImgSrc(PORTRAIT_FALLBACK)}
                      alt="Darane Shivanganam - Advertisement Director &amp; Filmmaker in Erode, Tamil Nadu"
                      className="h-full w-full object-cover"
                      loading="eager"
                      width="80"
                      height="96"
                    />
                  </div>
                  <div className="flex flex-col gap-1 pr-2">
                    <span className="text-base font-medium text-white">
                      Contact Darane
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/70">
                      Aspiring Director & Storyteller
                    </span>
                  </div>
                </div>

                {/* Quick Connect Bar */}
                <div className="flex items-center justify-between gap-1.5 pt-3 border-t border-white/15">
                  <a
                    href="tel:+916380370570"
                    title="Direct Call (+91 6380370570)"
                    className="p-2 rounded-xl glass-badge hover:bg-sky-500/30 text-sky-300 hover:text-white transition-all cursor-pointer"
                  >
                    <Phone size={15} />
                  </a>
                  <a
                    href="https://wa.me/916380370570"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="WhatsApp Direct Chat"
                    className="p-2 rounded-xl glass-badge hover:bg-emerald-500/30 text-emerald-300 hover:text-white transition-all cursor-pointer"
                  >
                    <MessageCircle size={15} />
                  </a>
                  <a
                    href="mailto:daraneshivakumar@gmail.com"
                    title="Email: daraneshivakumar@gmail.com"
                    className="p-2 rounded-xl glass-badge hover:bg-amber-500/30 text-amber-300 hover:text-white transition-all cursor-pointer"
                  >
                    <Mail size={15} />
                  </a>
                  <a
                    href="https://www.instagram.com/daraneshiva_creator/"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Instagram: @daraneshiva_creator"
                    className="p-2 rounded-xl glass-badge hover:bg-pink-500/30 text-pink-300 hover:text-white transition-all cursor-pointer"
                  >
                    <Instagram size={15} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/darane/"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="LinkedIn: in/darane"
                    className="p-2 rounded-xl glass-badge hover:bg-blue-500/30 text-blue-300 hover:text-white transition-all cursor-pointer"
                  >
                    <Linkedin size={15} />
                  </a>
                </div>
              </div>
            </Reveal>
        </div>
      </div>

      {/* Booking Modal */}
      {showBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xl transition-all duration-300">
          <div className="relative w-full max-w-md rounded-2xl glass-panel p-6 sm:p-8 shadow-2xl">
            <button
              onClick={() => setShowBooking(false)}
              className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors p-1.5 rounded-full hover:bg-white/10"
            >
              <X size={20} />
            </button>

            {!booked ? (
              <div>
                <div className="flex items-center gap-2 mb-3 text-white/80">
                  <Calendar size={18} />
                  <span className="text-xs font-mono tracking-[0.15em] uppercase text-white/70">
                    Direct Pitch with Darane
                  </span>
                </div>
                <h3 className="text-2xl font-medium text-white mb-2">
                  Book 15-Min Director Session
                </h3>
                <p className="text-sm text-white/75 mb-6 leading-relaxed">
                  Discuss script ideas, visual pre-visualization, co-direction, or commercial video production directly with Darane.
                </p>

                <form onSubmit={handleConfirmBooking} className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-[0.15em] text-white/70 mb-2">
                      Select Preferred Slot
                    </label>
                    <select
                      value={selectedTime}
                      onChange={(e) => setSelectedTime(e.target.value)}
                      className="w-full rounded-xl glass-input px-4 py-3 text-sm text-white"
                    >
                      <option value="Tomorrow at 10:00 AM" className="bg-[#121216] text-white">
                        Tomorrow at 10:00 AM (IST)
                      </option>
                      <option value="Tomorrow at 3:00 PM" className="bg-[#121216] text-white">
                        Tomorrow at 3:00 PM (IST)
                      </option>
                      <option value="Friday at 5:00 PM" className="bg-[#121216] text-white">
                        Friday at 5:00 PM (IST)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-[0.15em] text-white/70 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Director / Producer Name"
                      value={bookingName}
                      onChange={(e) => setBookingName(e.target.value)}
                      className="w-full rounded-xl glass-input px-4 py-3 text-sm text-white placeholder-white/40"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-[0.15em] text-white/70 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 9876543210"
                      value={bookingPhone}
                      onChange={(e) => setBookingPhone(e.target.value)}
                      className="w-full rounded-xl glass-input px-4 py-3 text-sm text-white placeholder-white/40"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isBookingSubmitting}
                    className="w-full rounded-full bg-white py-3 text-sm font-medium text-black hover:bg-white/90 disabled:opacity-70 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                  >
                    {isBookingSubmitting ? (
                      <span>Submitting Session Request...</span>
                    ) : (
                      <>
                        <span>Confirm Session</span>
                        <ChevronRight size={16} />
                      </>
                    )}
                  </button>
                </form>
              </div>
            ) : (
              <div className="py-8 text-center space-y-3">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-400/30 mb-4">
                  <Check size={24} />
                </div>
                <h3 className="text-xl font-medium text-white">Pitch Request Sent!</h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  Session request for <strong className="text-white">{selectedTime}</strong> sent directly to <strong className="text-sky-300">daraneshivakumar@gmail.com</strong>.
                </p>
                <p className="text-xs text-white/60">
                  Darane will reach out to <strong className="text-white">{bookingPhone}</strong> to finalize the meeting.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

