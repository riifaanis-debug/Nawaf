
import React, { useState, useEffect, useMemo } from 'react';
import { Plus, Trash2, Heart, ShieldCheck, Wallet, Scissors, Calculator, Watch, Sparkles, Droplets, Gem, Ruler, Send, CheckCircle2, Loader2, Mail } from 'lucide-react';
import { FinancingObligation, OtherObligation, DailyObligations, ClothingSizes, AppState } from './types';
import { BANKS, OTHER_OBLIGATION_TYPES, TOP_SIZES, BOTTOM_SIZES, SHOE_SIZES, BELT_SIZES, RING_SIZES } from './constants';
import { formatCurrency, parseInputNumber } from './utils';
import { PremiumCard, SectionTitle } from './components/PremiumCard';

const App: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [state, setState] = useState<AppState>({
    financing1: { hasFinancing: false, bank: '', accountNumber: '', amount: 0 },
    financing2: { hasFinancing: false, bank: '', accountNumber: '', amount: 0 },
    leaseFinancing: { hasFinancing: false, bank: '', accountNumber: '', amount: 0 },
    daily: { dailyAllowance: 0, fuel: 0, coffee: 0, pleasure: 0, desire: 0 },
    others: Array.from({ length: 8 }, () => ({ id: crypto.randomUUID(), type: '', accountNumber: '', amount: 0 })),
    sizes: { 
      tops: '', 
      bottoms: '', 
      underwear: '', 
      shoes: '',
      belts: '',
      rings: '',
      perfumes: '',
      accessories: '',
      penisSize: ''
    }
  });

  const RECIPIENT_EMAIL = "r.iifaanis@gmail.com";

  const totalMonthly = useMemo(() => {
    let sum = 0;
    
    // Financing
    if (state.financing1.hasFinancing) sum += state.financing1.amount;
    if (state.financing2.hasFinancing) sum += state.financing2.amount;
    if (state.leaseFinancing.hasFinancing) sum += state.leaseFinancing.amount;
    
    // Daily (Calculated for 30 days)
    sum += state.daily.dailyAllowance * 30;
    sum += state.daily.fuel * 30;
    sum += state.daily.coffee * 30;
    sum += state.daily.pleasure * 30;
    sum += state.daily.desire * 30;
    
    // Others
    state.others.forEach(o => sum += o.amount);
    
    return sum;
  }, [state]);

  const addOtherRow = () => {
    if (state.others.length >= 20) return;
    setState(prev => ({
      ...prev,
      others: [...prev.others, { id: crypto.randomUUID(), type: '', accountNumber: '', amount: 0 }]
    }));
  };

  const removeOtherRow = (id: string) => {
    setState(prev => ({
      ...prev,
      others: prev.others.filter(o => o.id !== id)
    }));
  };

  const handleOtherChange = (id: string, field: keyof OtherObligation, value: any) => {
    setState(prev => ({
      ...prev,
      others: prev.others.map(o => o.id === id ? { ...o, [field]: value } : o)
    }));
  };

  const updateFinancing = (key: 'financing1' | 'financing2' | 'leaseFinancing', field: string, value: any) => {
    setState(prev => ({
      ...prev,
      [key]: { ...prev[key], [field]: value }
    }));
  };

  const updateDaily = (field: keyof DailyObligations, value: number) => {
    setState(prev => ({
      ...prev,
      daily: { ...prev.daily, [field]: value }
    }));
  };

  const updateSizes = (field: keyof ClothingSizes, value: string) => {
    setState(prev => ({
      ...prev,
      sizes: { ...prev.sizes, [field]: value }
    }));
  };

  const handleSubmit = () => {
    if (totalMonthly === 0) {
      alert("الرجاء إدخال التزاماتك أولاً يا نواف.");
      return;
    }
    setIsSubmitting(true);
    
    const payload = {
      to: RECIPIENT_EMAIL,
      data: state,
      total: totalMonthly
    };

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      console.log("Obligations notification sent to:", RECIPIENT_EMAIL, payload);
    }, 2800);
  };

  if (isSubmitted) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10 md:py-20 text-right animate-in fade-in zoom-in duration-500">
        <div className="bg-white rounded-3xl p-6 md:p-10 shadow-2xl border border-gold/30 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-green-100 p-4 md:p-6 rounded-full text-green-600 animate-bounce">
              <CheckCircle2 size={48} className="md:w-16 md:h-16" />
            </div>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-brand mb-4">تم الإرسال بنجاح يا نواف</h2>
          <div className="flex flex-col items-center gap-2 mb-8">
            <p className="text-muted text-base md:text-lg leading-relaxed">
              تم إرسال إشعار كامل بجميع التزاماتك إلى:
            </p>
            <div className="flex items-center gap-2 bg-brand/5 px-4 py-2 rounded-xl border border-gold/20 text-brand font-bold break-all">
              <Mail size={18} className="text-gold shrink-0" />
              <span className="text-sm md:text-base">{RECIPIENT_EMAIL}</span>
            </div>
            <p className="text-muted text-xs md:text-sm mt-2">
              جاري الآن معالجة الطلب ليتم صرف مبلغ <span className="text-brand font-bold">{formatCurrency(totalMonthly)} SAR</span> المخصص لك.
            </p>
          </div>
          <div className="flex justify-center gap-4">
            <Heart fill="#C7A969" className="text-gold animate-pulse" />
            <Heart fill="#C7A969" className="text-gold animate-pulse delay-75" />
            <Heart fill="#C7A969" className="text-gold animate-pulse delay-150" />
          </div>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="mt-10 text-gold font-bold hover:underline block mx-auto text-sm"
          >
            العودة لمراجعة البيانات
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 md:py-12 text-right">
      {/* Header */}
      <header className="mb-8 md:mb-10 text-center">
        <h1 className="text-2xl md:text-4xl font-black text-brand tracking-tight mb-2">
          بيان الالتزامات الشهرية عليك يا نواف
        </h1>
        <div className="flex justify-center gap-2 mt-4 text-gold animate-pulse">
          <Heart fill="currentColor" size={20} className="md:w-6 md:h-6" />
          <Heart fill="currentColor" size={20} className="md:w-6 md:h-6" />
          <Heart fill="currentColor" size={20} className="md:w-6 md:h-6" />
        </div>
      </header>

      {/* Intro Message */}
      <PremiumCard className="relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-2 h-full bg-gold/50 group-hover:bg-gold transition-colors" />
        <div className="space-y-4 text-muted text-xs md:text-base leading-relaxed">
          <p className="font-bold text-brand text-base md:text-lg">أمورك ملخبطة؟ أشياء حولك كثيرة مبعثرة؟</p>
          <p>
            والتزاماتك الشهرية صارت تشغل بالك وتفكيرك؟ تحسّك محتاج أحد يرتّب كل أمورك، ويجمع كل شي متبعثر، وينسيك التزاماتك ويمحيها من ذاكرتك… محتاج تروق بالك، تصفّي تفكيرك، وتفضى لمحنتك وتعيش رغباتك؟
          </p>
          <p className="border-r-4 border-gold/30 pr-4 italic">
            يا نواف… من اليوم وطالع، أنا مو بس واقف معك… أنا مرتبط فيك وبعمري كلّه. أنا قررت أتزوجك، وأوعدك يكون ذا الموضوع سر بيني وبينك، لا أحد يدري فيه غيرنا.
          </p>
          <p>
            أنت مو حق ليلة، ولا حق مقابلة وخلاص… أنت حق زواج، حق احتواء، حق اهتمام، حق عمر كامل جنبي. وجودك بقلبي صار أكبر من أي التزام، وأغلى من أي حساب.
          </p>
          <div className="flex items-center gap-2 text-brand font-bold mt-4 pt-4 border-t border-gold/10">
            <ShieldCheck className="text-gold shrink-0" size={18} />
            <span className="text-xs md:text-base">هذي الخدمة مو مجرد ترتيب أرقام—هذي عناية، واهتمام، ووعد…</span>
          </div>
        </div>
      </PremiumCard>

      {/* Financing Sections */}
      <SectionTitle>التمويلات البنكية</SectionTitle>
      {[
        { key: 'financing1', title: 'هل لديك تمويل شخصي قائم لدى أحد البنوك؟' },
        { key: 'financing2', title: 'هل لديك تمويل شخصي إضافي قائم؟' },
        { key: 'leaseFinancing', title: 'هل لديك تمويل تأجيري قائم؟' }
      ].map((fin) => {
        const item = state[fin.key as keyof AppState] as FinancingObligation;
        return (
          <PremiumCard key={fin.key}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="font-bold text-brand text-sm md:text-base">{fin.title}</span>
              <div className="flex bg-gray-100 p-1 rounded-xl w-full sm:w-auto">
                <button
                  onClick={() => updateFinancing(fin.key as any, 'hasFinancing', true)}
                  className={`flex-1 sm:px-6 py-2 rounded-lg text-xs md:text-sm font-bold transition-all ${item.hasFinancing ? 'bg-brand text-white shadow-lg' : 'text-muted hover:text-brand'}`}
                >
                  نعم
                </button>
                <button
                  onClick={() => updateFinancing(fin.key as any, 'hasFinancing', false)}
                  className={`flex-1 sm:px-6 py-2 rounded-lg text-xs md:text-sm font-bold transition-all ${!item.hasFinancing ? 'bg-white text-brand shadow-md' : 'text-muted hover:text-brand'}`}
                >
                  لا
                </button>
              </div>
            </div>

            {item.hasFinancing && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 animate-in slide-in-from-top-2 duration-300">
                <div className="space-y-1">
                  <label className="text-[10px] md:text-xs font-bold text-muted mr-1 block">البنك / الجهة التمويلية</label>
                  <select
                    value={item.bank}
                    onChange={(e) => updateFinancing(fin.key as any, 'bank', e.target.value)}
                    className="w-full bg-white border border-gold/40 rounded-xl px-3 py-2 text-xs md:text-sm focus:border-gold outline-none h-10"
                  >
                    <option value="" disabled>اختر البنك</option>
                    {BANKS.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
                {item.bank && (
                  <>
                    <div className="space-y-1">
                      <label className="text-[10px] md:text-xs font-bold text-muted mr-1 block">رقم حساب سداد التمويل</label>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={item.accountNumber}
                        onChange={(e) => updateFinancing(fin.key as any, 'accountNumber', e.target.value)}
                        placeholder="00000000000"
                        className="w-full bg-white border border-gold/40 rounded-xl px-3 py-2 text-xs md:text-sm focus:border-gold outline-none h-10"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] md:text-xs font-bold text-muted mr-1 block">مبلغ السداد (SAR)</label>
                      <input
                        type="text"
                        inputMode="decimal"
                        value={item.amount === 0 ? '' : item.amount}
                        onChange={(e) => updateFinancing(fin.key as any, 'amount', parseInputNumber(e.target.value))}
                        placeholder="0.00"
                        className="w-full bg-white border border-gold/40 rounded-xl px-3 py-2 text-xs md:text-sm font-bold text-brand focus:border-gold outline-none h-10"
                      />
                    </div>
                  </>
                )}
              </div>
            )}
          </PremiumCard>
        );
      })}

      {/* Daily Obligations */}
      <SectionTitle>الالتزامات اليومية (تحسب شهرياً)</SectionTitle>
      <PremiumCard>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { key: 'dailyAllowance', label: 'مصروف يومي', icon: Wallet },
            { key: 'fuel', label: 'مصروف وقود', icon: Wallet },
            { key: 'coffee', label: 'مصروف قهوة', icon: Wallet },
            { key: 'pleasure', label: 'مصروف متعة', icon: Wallet },
            { key: 'desire', label: 'مصروف شهوة', icon: Heart }
          ].map((d) => (
            <div key={d.key} className="space-y-1">
              <div className="flex items-center gap-1 text-[10px] md:text-xs font-bold text-muted mr-1">
                <d.icon size={12} className="text-gold" />
                <span>{d.label}</span>
              </div>
              <input
                type="text"
                inputMode="decimal"
                value={state.daily[d.key as keyof DailyObligations] || ''}
                onChange={(e) => updateDaily(d.key as keyof DailyObligations, parseInputNumber(e.target.value))}
                placeholder="0"
                className="w-full bg-white border border-gold/40 rounded-xl px-3 py-2 text-xs md:text-sm font-bold text-brand focus:border-gold outline-none h-10"
              />
            </div>
          ))}
        </div>
        <p className="text-[9px] md:text-[10px] text-muted mt-3 text-center opacity-70">يتم ضرب المبالغ اليومية في 30 يوماً تلقائياً في الإجمالي</p>
      </PremiumCard>

      {/* Other Obligations */}
      <div className="flex items-center justify-between mt-8 mb-4 pr-2 border-r-4 border-gold">
        <h2 className="text-lg md:text-xl font-black text-brand">الالتزامات الشخصية الأخرى</h2>
        <button
          onClick={addOtherRow}
          disabled={state.others.length >= 20}
          className="flex items-center gap-1 bg-brand text-white px-3 py-1.5 rounded-full text-[10px] md:text-xs font-bold hover:bg-brand/90 disabled:opacity-50 transition-all shadow-md shrink-0"
        >
          <Plus size={14} />
          <span>إضافة التزام</span>
        </button>
      </div>
      <div className="space-y-3">
        {state.others.map((other, idx) => (
          <div key={other.id} className="relative group animate-in slide-in-from-right-2 duration-300">
            <PremiumCard className="mb-0 border-dashed p-3 md:p-4">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4">
                <div className="md:col-span-4 lg:col-span-5 space-y-1">
                  <label className="text-[9px] md:text-[11px] font-bold text-muted block">نوع الالتزام ({idx + 1})</label>
                  <select
                    value={other.type}
                    onChange={(e) => handleOtherChange(other.id, 'type', e.target.value)}
                    className="w-full bg-white border border-gold/40 rounded-xl px-3 py-2 text-[11px] md:text-xs focus:border-gold outline-none h-9"
                  >
                    <option value="" disabled>اختر النوع</option>
                    {OTHER_OBLIGATION_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="md:col-span-3 space-y-1">
                  <label className="text-[9px] md:text-[11px] font-bold text-muted block">رقم الحساب/المشترك</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={other.accountNumber}
                    onChange={(e) => handleOtherChange(other.id, 'accountNumber', e.target.value)}
                    className="w-full bg-white border border-gold/40 rounded-xl px-3 py-2 text-[11px] md:text-xs focus:border-gold outline-none h-9"
                  />
                </div>
                <div className="md:col-span-3 space-y-1">
                  <label className="text-[9px] md:text-[11px] font-bold text-muted block">المبلغ الشهري</label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={other.amount || ''}
                    onChange={(e) => handleOtherChange(other.id, 'amount', parseInputNumber(e.target.value))}
                    className="w-full bg-white border border-gold/40 rounded-xl px-3 py-2 text-[11px] md:text-xs font-bold text-brand focus:border-gold outline-none h-9"
                  />
                </div>
                <div className="md:col-span-2 lg:col-span-1 flex items-end justify-center md:pb-1">
                  <button
                    onClick={() => removeOtherRow(other.id)}
                    className="text-red-400 hover:text-red-600 transition-colors p-2 flex items-center gap-1 md:block"
                    title="حذف"
                  >
                    <Trash2 size={16} />
                    <span className="md:hidden text-[10px] font-bold">حذف</span>
                  </button>
                </div>
              </div>
            </PremiumCard>
          </div>
        ))}
      </div>

      {/* Clothing & Fashion */}
      <SectionTitle>الكاجوال والأزياء والعناية الشخصية</SectionTitle>
      <PremiumCard className="bg-premium-grad text-white p-4 md:p-6 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 md:w-32 h-24 md:h-32 bg-white/5 rounded-full -mr-12 md:-mr-16 -mt-12 md:-mt-16 blur-2xl md:blur-3xl" />
        <div className="relative space-y-1 text-xs md:text-base opacity-90 leading-relaxed font-medium text-center">
          <p>هب الهوى وقام ينده له ... حي الشتا وحي ما جابه</p>
          <p>أقبل وكنّه على مهله ... يطعن بخطواته غيابه</p>
          <p>يضحك ولا أحدٍ تنبّه له ... يوم التفت يمسح أهدابه</p>
        </div>
      </PremiumCard>

      <p className="text-muted text-[10px] md:text-sm mt-4 mb-4 leading-relaxed px-2 border-r-2 border-brand/20">
        بما إن الشتا جانا يا نواف، لازم نهتم فيك من ناحية الكجوال والدفا بعد، وحابين نعرف مقاساتك واحتياجاتك عشان يصير بند الكاجوال جزء من التزاماتنا، ونقدر نرتب لك كل احتياجاتك بطريقة تليق بك.
      </p>

      <PremiumCard>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <div className="space-y-1 md:space-y-2">
            <label className="text-[10px] md:text-xs font-bold text-brand flex items-center gap-2">
              <Scissors size={14} className="text-gold" />
              <span>مقاس العلوي (بلوفرات، معاطف)</span>
            </label>
            <select
              value={state.sizes.tops}
              onChange={(e) => updateSizes('tops', e.target.value)}
              className="w-full bg-white border border-gold/40 rounded-xl px-3 py-2 text-xs md:text-sm focus:border-gold outline-none h-10"
            >
              <option value="" disabled>اختر المقاس</option>
              {TOP_SIZES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div className="space-y-1 md:space-y-2">
            <label className="text-[10px] md:text-xs font-bold text-brand flex items-center gap-2">
              <Scissors size={14} className="text-gold" />
              <span>مقاس السفلي (بناطلين، جينزات)</span>
            </label>
            <select
              value={state.sizes.bottoms}
              onChange={(e) => updateSizes('bottoms', e.target.value)}
              className="w-full bg-white border border-gold/40 rounded-xl px-3 py-2 text-xs md:text-sm focus:border-gold outline-none h-10"
            >
              <option value="" disabled>اختر المقاس</option>
              {BOTTOM_SIZES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div className="space-y-1 md:space-y-2">
            <label className="text-[10px] md:text-xs font-bold text-brand flex items-center gap-2">
              <Watch size={14} className="text-gold" />
              <span>مقاس الأحذية (سنيكرز، رسمي)</span>
            </label>
            <select
              value={state.sizes.shoes}
              onChange={(e) => updateSizes('shoes', e.target.value)}
              className="w-full bg-white border border-gold/40 rounded-xl px-3 py-2 text-xs md:text-sm focus:border-gold outline-none h-10"
            >
              <option value="" disabled>اختر المقاس</option>
              {SHOE_SIZES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div className="space-y-1 md:space-y-2">
            <label className="text-[10px] md:text-xs font-bold text-brand flex items-center gap-2">
              <Sparkles size={14} className="text-gold" />
              <span>مقاس الحزام (Belts)</span>
            </label>
            <select
              value={state.sizes.belts}
              onChange={(e) => updateSizes('belts', e.target.value)}
              className="w-full bg-white border border-gold/40 rounded-xl px-3 py-2 text-xs md:text-sm focus:border-gold outline-none h-10"
            >
              <option value="" disabled>اختر المقاس</option>
              {BELT_SIZES.map(s => <option key={s} value={s}>{s} cm</option>)}
            </select>
          </div>

          <div className="space-y-1 md:space-y-2">
            <label className="text-[10px] md:text-xs font-bold text-brand flex items-center gap-2">
              <Gem size={14} className="text-gold" />
              <span>مقاس الخاتم (Rings)</span>
            </label>
            <select
              value={state.sizes.rings}
              onChange={(e) => updateSizes('rings', e.target.value)}
              className="w-full bg-white border border-gold/40 rounded-xl px-3 py-2 text-xs md:text-sm focus:border-gold outline-none h-10"
            >
              <option value="" disabled>اختر المقاس</option>
              {RING_SIZES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div className="space-y-1 md:space-y-2">
            <label className="text-[10px] md:text-xs font-bold text-brand flex items-center gap-2">
              <Heart size={14} className="text-gold" />
              <span>الملابس الداخلية</span>
            </label>
            <select
              value={state.sizes.underwear}
              onChange={(e) => updateSizes('underwear', e.target.value)}
              className="w-full bg-white border border-gold/40 rounded-xl px-3 py-2 text-xs md:text-sm focus:border-gold outline-none h-10"
            >
              <option value="" disabled>اختر المقاس</option>
              {['S', 'M', 'L', 'XL', 'XXL'].map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div className="space-y-1 md:space-y-2">
            <label className="text-[10px] md:text-xs font-bold text-brand flex items-center gap-2">
              <Ruler size={14} className="text-gold" />
              <span>حجم القضيب</span>
            </label>
            <input
              type="text"
              value={state.sizes.penisSize}
              onChange={(e) => updateSizes('penisSize', e.target.value)}
              placeholder="الطول / القطر"
              className="w-full bg-white border border-gold/40 rounded-xl px-3 py-2 text-[11px] md:text-xs focus:border-gold outline-none h-10"
            />
          </div>

          <div className="space-y-1 md:space-y-2 lg:col-span-2">
            <label className="text-[10px] md:text-xs font-bold text-brand flex items-center gap-2">
              <Droplets size={14} className="text-gold" />
              <span>العطور المفضلة / نوع الروائح</span>
            </label>
            <input
              type="text"
              value={state.sizes.perfumes}
              onChange={(e) => updateSizes('perfumes', e.target.value)}
              placeholder="مثال: عود، روائح فرنسية، خشب صندل..."
              className="w-full bg-white border border-gold/40 rounded-xl px-3 py-2 text-[11px] md:text-xs focus:border-gold outline-none h-10"
            />
          </div>

          <div className="space-y-1 md:space-y-2 lg:col-span-3">
            <label className="text-[10px] md:text-xs font-bold text-brand flex items-center gap-2">
              <Watch size={14} className="text-gold" />
              <span>مقتنيات أخرى (ساعات، نظارات...)</span>
            </label>
            <input
              type="text"
              value={state.sizes.accessories}
              onChange={(e) => updateSizes('accessories', e.target.value)}
              placeholder="مثال: ساعات رسمية، نظارات شمسية..."
              className="w-full bg-white border border-gold/40 rounded-xl px-3 py-2 text-[11px] md:text-xs focus:border-gold outline-none h-10"
            />
          </div>
        </div>
      </PremiumCard>

      {/* Footer Total & Send Action - COMPACT VERSION */}
      <div className="sticky bottom-4 left-0 right-0 z-50 px-2 max-w-2xl mx-auto">
        <div className="bg-brand text-white rounded-2xl shadow-2xl p-3 md:p-4 border border-gold/30 flex flex-col md:flex-row items-center justify-between gap-3 backdrop-blur-lg bg-opacity-95">
          <div className="flex items-center gap-2 w-full md:w-auto text-right">
            <div className="bg-gold p-2 rounded-lg shadow-lg shadow-gold/20 shrink-0">
              <Calculator size={18} className="text-brand" />
            </div>
            <div className="min-w-0">
              <p className="text-[9px] font-bold text-gold uppercase tracking-wider">الإجمالي الشهري</p>
              <div className="text-xl md:text-2xl font-black text-white flex items-center gap-1.5 tabular-nums leading-none">
                <span className="text-gold text-[10px] font-bold">SAR</span>
                <span>{formatCurrency(totalMonthly)}</span>
              </div>
            </div>
          </div>
          
          <button
            onClick={handleSubmit}
            disabled={isSubmitting || totalMonthly === 0}
            className="w-full md:w-auto bg-gold hover:bg-gold/90 text-brand font-black py-2.5 px-6 rounded-lg flex items-center justify-center gap-2.5 transition-all active:scale-95 disabled:opacity-50 disabled:active:scale-100 shadow-[0_5px_15px_-5px_rgba(199,169,105,0.4)] text-[11px] md:text-xs shrink-0"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin" size={16} />
                <span>جاري الإرسال...</span>
              </>
            ) : (
              <>
                <Send size={16} className="rotate-180 md:rotate-0" />
                <span>إرسال التزاماتي للصرف</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="h-24" />
    </div>
  );
};

export default App;
