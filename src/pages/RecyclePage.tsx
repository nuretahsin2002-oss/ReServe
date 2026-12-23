import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Leaf,
  LogOut,
  MapPin,
  Minus,
  Plus,
  QrCode,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { CAMPUS_BINS } from '../data/catalog';
import { StudentProfile, useStore } from '../context/StoreContext';
import { AppRoute } from '../lib/router';

interface RecyclePageProps {
  onNavigate: (route: AppRoute) => void;
}

export const RecyclePage: React.FC<RecyclePageProps> = ({ onNavigate }) => {
  const {
    student,
    stamps,
    totalPouchesReturnedByUser,
    freeVegCredits,
    returnHistory,
    loginStudent,
    logoutStudent,
    logPouchReturn,
  } = useStore();

  // Sign-in form state when logged out
  const [loginName, setLoginName] = useState('');
  const [loginStudentId, setLoginStudentId] = useState('');
  const [loginCampus, setLoginCampus] = useState<'IUB' | 'NSU' | 'Bashundhara R/A'>('IUB');
  const [loginWhatsapp, setLoginWhatsapp] = useState('');
  const [loginEmail, setLoginEmail] = useState('');

  // QR scan check-in state
  const [selectedBinCode, setSelectedBinCode] = useState(CAMPUS_BINS[0].code);
  const [manualBinCode, setManualBinCode] = useState('');
  const [pouchCount, setPouchCount] = useState(2);
  const [isScanning, setIsScanning] = useState(false);
  const [scanFeedback, setScanFeedback] = useState<{
    message: string;
    unlockedReward: boolean;
  } | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginName.trim() || !loginStudentId.trim()) return;
    const profile: StudentProfile = {
      name: loginName.trim(),
      studentId: loginStudentId.trim().toUpperCase(),
      campus: loginCampus,
      whatsapp: loginWhatsapp.trim() || '01711-000000',
      email: loginEmail.trim() || `${loginStudentId.trim().toLowerCase()}@campus.edu.bd`,
    };
    loginStudent(profile);
  };

  const handleQrScanSubmit = () => {
    const resolvedCode = (manualBinCode.trim() || selectedBinCode).toUpperCase();
    const matchedBin =
      CAMPUS_BINS.find((b) => b.code === resolvedCode) ?? CAMPUS_BINS[0];

    setIsScanning(true);
    setScanFeedback(null);

    window.setTimeout(() => {
      const result = logPouchReturn(matchedBin.code, matchedBin.name, pouchCount);
      setIsScanning(false);
      setManualBinCode('');

      if (result.rewardsUnlockedNow > 0) {
        setScanFeedback({
          message: `Verified ${pouchCount} clean pouches at ${matchedBin.name}. 10-stamp milestone reached — ${result.rewardsUnlockedNow} Free Veg Pack Credit (Tk ${result.rewardsUnlockedNow * 65}) unlocked for your next box.`,
          unlockedReward: true,
        });
      } else {
        setScanFeedback({
          message: `Verified ${pouchCount} clean pouches at ${matchedBin.name}. Your card now has ${result.newStamps}/10 stamps (${10 - result.newStamps} away from a free Veg pack).`,
          unlockedReward: false,
        });
      }
    }, 450);
  };

  const remainingForFreePack = 10 - stamps;

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-16 space-y-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E4E0D6] pb-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-medium text-[#1B4327]">
            IUB &amp; NSU Circular Kraft Program
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#171A17]">
            Return-10 Campus Recycling Tracker
          </h1>
          <p className="text-sm sm:text-base text-[#5C615B]">
            Rinse and drop clean empty kraft pouches at IUB Main Gate, NSU Plaza, or Bashundhara Block D. Scan the bin QR code to stamp your digital card—every 10 stamps automatically unlocks a free Veg pack credit.
          </p>
        </div>

        {student && (
          <div className="flex items-center gap-4 bg-white border border-[#E4E0D6] rounded-lg px-4 py-3 shrink-0">
            <div className="text-sm">
              <p className="font-semibold text-[#171A17]">{student.name}</p>
              <p className="text-xs text-[#5C615B] font-mono">
                {student.studentId} · {student.campus}
              </p>
            </div>
            <button
              type="button"
              onClick={logoutStudent}
              title="Sign out or switch student"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#5C615B] hover:text-[#171A17] bg-[#F4F1EA] rounded-md transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Switch
            </button>
          </div>
        )}
      </div>

      {!student ? (
        /* Student Sign-In Gate */
        <section className="max-w-xl mx-auto bg-white border border-[#E4E0D6] rounded-xl p-7 sm:p-9 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#1B4327] inline-flex items-center gap-1.5">
              <UserCheck className="w-4 h-4" /> Campus Student Check-In
            </p>
            <h2 className="text-2xl font-semibold text-[#171A17]">
              Sign in with your IUB / NSU student profile
            </h2>
            <p className="text-sm text-[#5C615B]">
              Link your student ID and WhatsApp number so your Return-10 credits apply automatically to your next Bashundhara box.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#171A17]">Full Name</span>
              <input
                type="text"
                required
                value={loginName}
                onChange={(e) => setLoginName(e.target.value)}
                placeholder="e.g. Farhana Rahman"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E0D6] rounded-md text-[#171A17] focus:outline-2 focus:outline-[#1B4327]"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#171A17]">Student / Resident ID</span>
                <input
                  type="text"
                  required
                  value={loginStudentId}
                  onChange={(e) => setLoginStudentId(e.target.value)}
                  placeholder="e.g. NSU-2214092"
                  className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-[#E4E0D6] rounded-md text-[#171A17] focus:outline-2 focus:outline-[#1B4327]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#171A17]">Campus Hub</span>
                <select
                  value={loginCampus}
                  onChange={(e) =>
                    setLoginCampus(e.target.value as 'IUB' | 'NSU' | 'Bashundhara R/A')
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E0D6] rounded-md text-[#171A17] focus:outline-2 focus:outline-[#1B4327]"
                >
                  <option value="IUB">IUB (Independent University)</option>
                  <option value="NSU">NSU (North South University)</option>
                  <option value="Bashundhara R/A">Bashundhara R/A Resident</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#171A17]">WhatsApp Number</span>
                <input
                  type="tel"
                  value={loginWhatsapp}
                  onChange={(e) => setLoginWhatsapp(e.target.value)}
                  placeholder="017XX-XXXXXX"
                  className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-[#E4E0D6] rounded-md text-[#171A17] focus:outline-2 focus:outline-[#1B4327]"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#171A17]">Campus Email</span>
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="name@northsouth.edu"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E0D6] rounded-md text-[#171A17] focus:outline-2 focus:outline-[#1B4327]"
                />
              </label>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="px-6 py-3 text-sm font-semibold text-white bg-[#1B4327] hover:bg-[#13311C] rounded-md transition-colors cursor-pointer"
              >
                Open My Return-10 Card
              </button>
              <button
                type="button"
                onClick={() =>
                  loginStudent({
                    name: 'Tanvir Ahmed',
                    studentId: 'IUB-2321048',
                    campus: 'IUB',
                    whatsapp: '01712-849201',
                    email: 'tanvir.ahmed@iub.edu.bd',
                  })
                }
                className="px-4 py-3 text-sm font-medium text-[#5C615B] hover:text-[#171A17] cursor-pointer"
              >
                Use Demo IUB Student
              </button>
            </div>
          </form>
        </section>
      ) : (
        <div className="space-y-12">
          {/* Two-Column Main Workspace: 10-Stamp Digital Card + QR Drop-Off Scanner */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left 7 Columns: Tactile 10-Stamp Digital Kraft Card */}
            <section className="lg:col-span-7 bg-[#F4F1EA] border border-[#DFD7C5] rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#DFD7C5] pb-6">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#5C615B]">
                    Return-10 Digital Stamp Card · {student.studentId}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-semibold text-[#171A17]">
                    {stamps} of 10 stamps collected
                  </h2>
                  <p className="text-sm text-[#5C615B]">
                    Return{' '}
                    <span className="font-mono font-semibold text-[#171A17]">
                      {remainingForFreePack}
                    </span>{' '}
                    more clean kraft {remainingForFreePack === 1 ? 'pouch' : 'pouches'} to automatically unlock your next free Veg pack (Tk 65 value).
                  </p>
                </div>

                <div className="bg-white border border-[#DFD7C5] rounded-lg px-4 py-3 text-left sm:text-right shrink-0">
                  <p className="text-xs text-[#5C615B]">Free Veg Credits</p>
                  <p className="font-mono text-2xl font-semibold tabular-nums text-[#1B4327]">
                    {freeVegCredits}
                  </p>
                  <p className="text-[11px] text-[#5C615B] font-mono tabular-nums">
                    Tk {(freeVegCredits * 65).toLocaleString()} value
                  </p>
                </div>
              </div>

              {/* 10 Stamp Grid */}
              <div
                className="grid grid-cols-5 gap-3 sm:gap-4"
                aria-label={`Recycling stamp progress: ${stamps} out of 10`}
              >
                {Array.from({ length: 10 }).map((_, idx) => {
                  const slotNumber = idx + 1;
                  const isStamped = slotNumber <= stamps;
                  const isRewardSlot = slotNumber === 10;

                  return (
                    <div
                      key={slotNumber}
                      className={`aspect-square rounded-xl border flex flex-col items-center justify-center p-2 transition-colors duration-200 ${
                        isStamped
                          ? 'bg-[#1B4327] border-[#1B4327] text-white'
                          : isRewardSlot
                            ? 'bg-white border-dashed border-[#B57D14] text-[#B57D14]'
                            : 'bg-white/75 border-dashed border-[#C9C1AE] text-[#5C615B]'
                      }`}
                    >
                      {isStamped ? (
                        <>
                          <Leaf className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2} />
                          <span className="mt-1 font-mono text-[11px] tabular-nums opacity-90">
                            #{slotNumber}
                          </span>
                        </>
                      ) : isRewardSlot ? (
                        <>
                          <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1.75} />
                          <span className="mt-1 font-mono text-[10px] font-semibold text-center leading-tight">
                            FREE VEG
                          </span>
                        </>
                      ) : (
                        <span className="font-mono text-sm font-medium tabular-nums">
                          {slotNumber}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Card Footer Actions */}
              <div className="pt-4 border-t border-[#DFD7C5] flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-[#5C615B]">
                  Lifetime pouches recycled by you:{' '}
                  <span className="font-mono font-semibold tabular-nums text-[#171A17]">
                    {totalPouchesReturnedByUser}
                  </span>
                </div>

                {freeVegCredits > 0 ? (
                  <button
                    type="button"
                    onClick={() => onNavigate('/subscribe')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B4327] hover:bg-[#13311C] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Redeem Free Veg Credit on Next Box
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <span className="text-xs text-[#5C615B]">
                    Credits auto-apply at checkout in Subscribe
                  </span>
                )}
              </div>
            </section>

            {/* Right 5 Columns: Campus Bin QR Scanner & Drop-Off */}
            <section className="lg:col-span-5 bg-white border border-[#E4E0D6] rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#1B4327] inline-flex items-center gap-1.5">
                  <QrCode className="w-4 h-4" /> Drop-Off QR Verification
                </p>
                <h2 className="text-2xl font-semibold text-[#171A17]">
                  Scan Campus Bin QR Code
                </h2>
                <p className="text-sm text-[#5C615B]">
                  Select the IUB or NSU bin you are standing at, set how many clean empty pouches you are dropping, and verify your scan.
                </p>
              </div>

              {/* Campus Bin Selector */}
              <div className="space-y-2.5">
                {CAMPUS_BINS.map((bin) => {
                  const selected = bin.code === selectedBinCode && !manualBinCode;
                  return (
                    <button
                      key={bin.code}
                      type="button"
                      onClick={() => {
                        setSelectedBinCode(bin.code);
                        setManualBinCode('');
                      }}
                      className={`w-full text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#FAFAF7] border-[#1B4327] ring-1 ring-[#1B4327]'
                          : 'bg-white border-[#E4E0D6] hover:border-[#BDB6A6]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#171A17] inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#1B4327]" />
                          {bin.name}
                        </span>
                        <span className="font-mono text-xs text-[#5C615B]">{bin.code}</span>
                      </div>
                      <p className="mt-1 text-xs text-[#5C615B]">{bin.hours}</p>
                    </button>
                  );
                })}
              </div>

              {/* Manual Bin Code + Pouch Count Stepper */}
              <div className="space-y-4 pt-2 border-t border-[#E4E0D6]">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-[#171A17]">Clean Pouches Returned</p>
                    <p className="text-xs text-[#5C615B]">Empty, rinsed &amp; flattened</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      aria-label="Decrease pouches"
                      disabled={pouchCount <= 1}
                      onClick={() => setPouchCount((c) => Math.max(1, c - 1))}
                      className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-[#E4E0D6] hover:bg-[#F4F1EA] disabled:opacity-40 cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-mono text-lg font-semibold tabular-nums w-6 text-center text-[#171A17]">
                      {pouchCount}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase pouches"
                      disabled={pouchCount >= 10}
                      onClick={() => setPouchCount((c) => Math.min(10, c + 1))}
                      className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-[#E4E0D6] hover:bg-[#F4F1EA] disabled:opacity-40 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <label className="block space-y-1">
                  <span className="text-xs text-[#5C615B]">
                    Or enter bin QR code manually (optional)
                  </span>
                  <input
                    type="text"
                    value={manualBinCode}
                    onChange={(e) => setManualBinCode(e.target.value)}
                    placeholder="IUB-BIN-01 / NSU-BIN-02 / BSR-BIN-03"
                    className="w-full px-3 py-2 text-xs font-mono bg-[#FAFAF7] border border-[#E4E0D6] rounded-md text-[#171A17] focus:outline-2 focus:outline-[#1B4327]"
                  />
                </label>

                <button
                  type="button"
                  disabled={isScanning}
                  onClick={handleQrScanSubmit}
                  className="w-full py-3.5 px-5 text-sm font-semibold text-white bg-[#1B4327] hover:bg-[#13311C] disabled:opacity-70 rounded-md transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <QrCode className="w-4 h-4" />
                  {isScanning
                    ? 'Verifying Campus Bin QR...'
                    : `Scan QR & Stamp +${pouchCount} ${pouchCount === 1 ? 'Pouch' : 'Pouches'}`}
                </button>

                {scanFeedback && (
                  <div
                    role="status"
                    className={`p-3.5 rounded-lg border text-xs leading-relaxed flex items-start gap-2.5 ${
                      scanFeedback.unlockedReward
                        ? 'bg-[#EDF5EF] border-[#1B4327]/30 text-[#1B4327]'
                        : 'bg-[#FAFAF7] border-[#E4E0D6] text-[#171A17]'
                    }`}
                  >
                    <Check className="w-4 h-4 shrink-0 mt-0.5 text-[#1B4327]" />
                    <span>{scanFeedback.message}</span>
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* Return History Table */}
          <section className="space-y-4">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-2xl font-semibold text-[#171A17]">Campus Drop-Off Log</h2>
              <span className="text-xs text-[#5C615B] font-mono tabular-nums">
                {returnHistory.length} verified drops
              </span>
            </div>

            <div className="bg-white border border-[#E4E0D6] rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E4E0D6] bg-[#FAFAF7] text-xs font-medium text-[#5C615B]">
                      <th className="py-3.5 px-5">Drop ID</th>
                      <th className="py-3.5 px-5">Date &amp; Time</th>
                      <th className="py-3.5 px-5">Campus Drop Point</th>
                      <th className="py-3.5 px-5 text-right">Pouches</th>
                      <th className="py-3.5 px-5 text-right">Reward Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E4E0D6] text-sm">
                    {returnHistory.map((item) => (
                      <tr key={item.id} className="hover:bg-[#FAFAF7]/60">
                        <td className="py-3.5 px-5 font-mono text-xs text-[#171A17]">
                          {item.id}
                        </td>
                        <td className="py-3.5 px-5 font-mono text-xs tabular-nums text-[#5C615B]">
                          {item.timestamp}
                        </td>
                        <td className="py-3.5 px-5 text-[#171A17]">
                          {item.binName}{' '}
                          <span className="font-mono text-xs text-[#5C615B]">({item.binCode})</span>
                        </td>
                        <td className="py-3.5 px-5 text-right font-mono font-semibold tabular-nums text-[#171A17]">
                          +{item.pouchesCount}
                        </td>
                        <td className="py-3.5 px-5 text-right text-xs">
                          {item.unlockedReward ? (
                            <span className="font-semibold text-[#1B4327]">
                              Unlocked 1 Free Veg Pack
                            </span>
                          ) : (
                            <span className="text-[#5C615B]">Stamped to card</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
