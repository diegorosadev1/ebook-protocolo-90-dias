import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, CreditCard, QrCode, CheckCircle2, ShieldCheck, Loader2, Copy, Check } from "lucide-react";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  productPrice: number;
}

export default function CheckoutModal({ isOpen, onClose, onSuccess, productPrice }: CheckoutModalProps) {
  const [paymentMethod, setPaymentMethod] = useState<"pix" | "card">("pix");
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState<"form" | "success">("form");

  // Pix states
  const [copiedPix, setCopiedPix] = useState(false);
  const [pixTimeLeft, setPixTimeLeft] = useState(600); // 10 minutes

  // Card states
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setStep("form");
    setIsProcessing(false);
    setPixTimeLeft(600);
  }, [isOpen]);

  useEffect(() => {
    if (paymentMethod !== "pix" || pixTimeLeft <= 0 || step !== "form" || !isOpen) return;
    const timer = setInterval(() => {
      setPixTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [paymentMethod, pixTimeLeft, step, isOpen]);

  const formatPixTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const copyPixKey = () => {
    const pixKey = "00020126580014br.gov.bcb.pix0136bgconsultoria90diaspixkey520400005303986540539.905802BR5915TeamBGConsulting6009Sao_Paulo6207050390D";
    navigator.clipboard.writeText(pixKey);
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 2000);
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 16);
    const formatted = val.replace(/(\d{4})/g, "$1 ").trim();
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 4);
    if (val.length >= 2) {
      setCardExpiry(`${val.slice(0, 2)}/${val.slice(2, 4)}`);
    } else {
      setCardExpiry(val);
    }
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 3);
    setCardCvv(val);
  };

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setStep("success");
    }, 2000);
  };

  const handleUnlock = () => {
    onSuccess();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-lg bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-zinc-900 bg-zinc-900/50">
          <div>
            <h3 className="font-display text-lg font-bold text-white tracking-wide uppercase">
              {step === "form" ? "Checkout Seguro" : "Pagamento Aprovado!"}
            </h3>
            <p className="text-xs text-zinc-400">BG Consultoria Fitness</p>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === "form" ? (
          <div className="p-6">
            {/* Price Summary */}
            <div className="flex justify-between items-center p-4 mb-6 bg-zinc-900/30 border border-zinc-900 rounded-xl">
              <div>
                <span className="text-xs text-zinc-400 uppercase font-mono">Produto</span>
                <p className="text-sm font-semibold text-white">Ebook Protocolo Definição 90 Dias</p>
              </div>
              <div className="text-right">
                <span className="text-xs text-zinc-400 uppercase font-mono">Valor total</span>
                <p className="text-lg font-bold text-red-500">R$ {productPrice.toFixed(2).replace(".", ",")}</p>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <button
                type="button"
                onClick={() => setPaymentMethod("pix")}
                className={`flex items-center justify-center gap-2 py-3 border rounded-xl font-medium text-sm transition ${
                  paymentMethod === "pix"
                    ? "bg-red-500/10 border-red-500 text-white"
                    : "border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-900"
                }`}
              >
                <QrCode className="w-4 h-4" />
                Pagar com PIX
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod("card")}
                className={`flex items-center justify-center gap-2 py-3 border rounded-xl font-medium text-sm transition ${
                  paymentMethod === "card"
                    ? "bg-red-500/10 border-red-500 text-white"
                    : "border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-900"
                }`}
              >
                <CreditCard className="w-4 h-4" />
                Cartão de Crédito
              </button>
            </div>

            {/* Pix Form */}
            {paymentMethod === "pix" && (
              <div className="space-y-4 text-center">
                <div className="p-4 bg-zinc-900/20 border border-zinc-900 rounded-xl inline-block mx-auto">
                  {/* QR Code Graphic using SVG */}
                  <svg className="w-36 h-36 text-white bg-white p-2 rounded-lg" viewBox="0 0 100 100">
                    <rect width="100" height="100" fill="white" />
                    {/* Corners */}
                    <rect x="10" y="10" width="20" height="20" fill="black" />
                    <rect x="13" y="13" width="14" height="14" fill="white" />
                    <rect x="16" y="16" width="8" height="8" fill="black" />

                    <rect x="70" y="10" width="20" height="20" fill="black" />
                    <rect x="73" y="13" width="14" height="14" fill="white" />
                    <rect x="76" y="16" width="8" height="8" fill="black" />

                    <rect x="10" y="70" width="20" height="20" fill="black" />
                    <rect x="13" y="73" width="14" height="14" fill="white" />
                    <rect x="16" y="16" width="8" height="8" fill="black" />
                    <rect x="16" y="76" width="8" height="8" fill="black" />

                    {/* QR Pixels simulated */}
                    <rect x="35" y="15" width="5" height="5" fill="black" />
                    <rect x="45" y="20" width="10" height="5" fill="black" />
                    <rect x="35" y="30" width="5" height="10" fill="black" />
                    <rect x="50" y="35" width="15" height="5" fill="black" />
                    <rect x="40" y="45" width="5" height="5" fill="black" />
                    <rect x="15" y="45" width="5" height="15" fill="black" />
                    <rect x="25" y="55" width="10" height="5" fill="black" />

                    <rect x="55" y="50" width="5" height="15" fill="black" />
                    <rect x="70" y="55" width="15" height="5" fill="black" />
                    <rect x="80" y="35" width="5" height="15" fill="black" />
                    <rect x="65" y="70" width="10" height="10" fill="black" />
                    <rect x="80" y="70" width="10" height="5" fill="black" />
                    <rect x="45" y="80" width="15" height="10" fill="black" />
                    <rect x="35" y="70" width="5" height="5" fill="black" />
                    {/* Center BG Brand icon */}
                    <rect x="42" y="42" width="16" height="16" fill="black" rx="2" />
                    <text x="50" y="53" fill="red" fontSize="10" fontWeight="bold" textAnchor="middle">BG</text>
                  </svg>
                </div>

                <div className="space-y-1">
                  <p className="text-sm font-medium text-zinc-300">Escaneie o código QR acima ou copie o código Pix abaixo</p>
                  <p className="text-xs text-red-400 font-mono">Expira em: {formatPixTime(pixTimeLeft)}</p>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    readOnly
                    value="00020126580014br.gov.bcb.pix0136bgconsultoria90diaspixkey..."
                    className="flex-1 px-3 py-2 bg-zinc-900 border border-zinc-800 text-zinc-400 rounded-xl text-xs font-mono outline-none"
                  />
                  <button
                    type="button"
                    onClick={copyPixKey}
                    className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl text-xs font-medium flex items-center gap-1.5 transition"
                  >
                    {copiedPix ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedPix ? "Copiado!" : "Copiar"}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setIsProcessing(true);
                    setTimeout(() => {
                      setIsProcessing(false);
                      setStep("success");
                    }, 1500);
                  }}
                  className="w-full mt-2 py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl text-sm uppercase tracking-wide transition shadow-lg shadow-red-600/15 flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Verificando pagamento...
                    </>
                  ) : (
                    "Confirmar Pagamento Simulado"
                  )}
                </button>
              </div>
            )}

            {/* Credit Card Form */}
            {paymentMethod === "card" && (
              <form onSubmit={handlePay} className="space-y-5">
                {/* 3D Simulated Interactive Card Display */}
                <div className="w-full h-44 [perspective:1000px] mb-2">
                  <motion.div
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.6 }}
                    className="relative w-full h-full [transform-style:preserve-3d] shadow-xl"
                  >
                    {/* Front of Card */}
                    <div className="absolute inset-0 w-full h-full p-5 bg-gradient-to-br from-zinc-800 to-zinc-950 border border-zinc-700 rounded-xl flex flex-col justify-between [backface-visibility:hidden]">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">BG Premium</p>
                          <div className="w-10 h-7 bg-yellow-600/30 border border-yellow-500/30 rounded-md mt-1.5 flex items-center justify-center overflow-hidden">
                            <span className="w-3 h-5 border-r border-zinc-500 opacity-60"></span>
                            <span className="w-3 h-5 border-r border-zinc-500 opacity-60"></span>
                          </div>
                        </div>
                        <span className="font-display font-black text-red-500 text-xl tracking-wider">BG</span>
                      </div>

                      <div>
                        <p className="text-base font-mono text-white tracking-widest">
                          {cardNumber || "•••• •••• •••• ••••"}
                        </p>
                      </div>

                      <div className="flex justify-between items-end">
                        <div className="max-w-[70%]">
                          <p className="text-[8px] font-mono text-zinc-400 uppercase">Titular do Cartão</p>
                          <p className="text-xs font-mono text-white truncate tracking-wide uppercase">
                            {cardName || "BRUNO GAGLIARDI"}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-[8px] font-mono text-zinc-400 uppercase">Validade</p>
                          <p className="text-xs font-mono text-white tracking-wider">
                            {cardExpiry || "MM/AA"}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Back of Card */}
                    <div className="absolute inset-0 w-full h-full p-5 bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-700 rounded-xl flex flex-col justify-between [backface-visibility:hidden] [transform:rotateY(180deg)]">
                      <div className="w-full h-10 bg-zinc-800 -mx-5 mt-2"></div>
                      <div className="flex justify-end pr-4 items-center gap-2">
                        <span className="text-[8px] font-mono text-zinc-400 uppercase">CVV</span>
                        <div className="w-12 py-1 bg-white text-zinc-900 font-mono text-right pr-2 text-xs font-bold rounded">
                          {cardCvv || "•••"}
                        </div>
                      </div>
                      <div className="text-[8px] text-zinc-500 leading-normal mb-1">
                        Este é um cartão simulado para demonstração e segurança da BG Consultoria. Nenhum valor real será debitado nesta simulação.
                      </div>
                    </div>
                  </motion.div>
                </div>

                <div className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 uppercase font-mono mb-1.5">Número do Cartão</label>
                    <input
                      type="text"
                      required
                      value={cardNumber}
                      onChange={handleCardNumberChange}
                      onFocus={() => setIsFlipped(false)}
                      placeholder="4532 0182 9382 0184"
                      className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 focus:border-red-500 focus:ring-1 focus:ring-red-500 text-white placeholder-zinc-600 rounded-xl text-sm outline-none transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 uppercase font-mono mb-1.5">Nome impresso no cartão</label>
                    <input
                      type="text"
                      required
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value.toUpperCase())}
                      onFocus={() => setIsFlipped(false)}
                      placeholder="BRUNO GAGLIARDI"
                      className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 focus:border-red-500 focus:ring-1 focus:ring-red-500 text-white placeholder-zinc-600 rounded-xl text-sm outline-none transition"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 uppercase font-mono mb-1.5">Expiração (MM/AA)</label>
                      <input
                        type="text"
                        required
                        value={cardExpiry}
                        onChange={handleExpiryChange}
                        onFocus={() => setIsFlipped(false)}
                        placeholder="12/28"
                        className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 focus:border-red-500 focus:ring-1 focus:ring-red-500 text-white placeholder-zinc-600 rounded-xl text-sm text-center outline-none transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 uppercase font-mono mb-1.5">CVV (Código)</label>
                      <input
                        type="text"
                        required
                        value={cardCvv}
                        onChange={handleCvvChange}
                        onFocus={() => setIsFlipped(true)}
                        onBlur={() => setIsFlipped(false)}
                        placeholder="123"
                        className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 focus:border-red-500 focus:ring-1 focus:ring-red-500 text-white placeholder-zinc-600 rounded-xl text-sm text-center outline-none transition"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-3 mt-1 bg-red-600 hover:bg-red-500 disabled:bg-zinc-800 disabled:text-zinc-500 text-white font-bold rounded-xl text-sm uppercase tracking-wide transition shadow-lg shadow-red-600/15 flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Processando pagamento...
                    </>
                  ) : (
                    `Pagar R$ ${productPrice.toFixed(2).replace(".", ",")}`
                  )}
                </button>
              </form>
            )}

            {/* Footer Trust badge */}
            <div className="mt-6 pt-4 border-t border-zinc-900 flex justify-center items-center gap-2 text-zinc-500 text-xs font-mono">
              <ShieldCheck className="w-4 h-4 text-green-500" />
              <span>Conexão criptografada por SSL • Simulação 100% Segura</span>
            </div>
          </div>
        ) : (
          /* Success Screen */
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 bg-green-500/10 border border-green-500/30 rounded-full flex items-center justify-center mx-auto text-green-500 animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h4 className="font-display text-xl font-bold text-white tracking-wide">
                Pagamento Confirmado com Sucesso!
              </h4>
              <p className="text-zinc-400 text-sm max-w-sm mx-auto leading-relaxed">
                Parabéns, meu amigo! Seu pagamento simulado foi processado. O acesso ao <strong>Protocolo Definição 90 Dias</strong> foi liberado em sua totalidade.
              </p>
            </div>

            <div className="p-4 bg-zinc-900/50 border border-zinc-900 rounded-xl text-left text-xs text-zinc-400 leading-relaxed font-mono">
              <p className="font-semibold text-zinc-300 mb-1">DETALHES DO SEU PEDIDO:</p>
              <p>• Transação: #BG90D-{Math.floor(100000 + Math.random() * 900000)}</p>
              <p>• Produto: Ebook Protocolo Definição 90 Dias</p>
              <p>• Plataforma: Área de Membros Interativa Premium</p>
              <p>• Suporte: Coach Bruno AI Integrado</p>
            </div>

            <button
              onClick={handleUnlock}
              className="w-full py-3.5 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl text-sm uppercase tracking-wider transition shadow-lg shadow-green-600/20"
            >
              Acessar eBook e Área de Membros
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
