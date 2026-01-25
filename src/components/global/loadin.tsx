
const DeliveryLoadingAnimation = () => {
  return (
    <div className="flex flex-col items-center justify-center overflow-hidden relative">
      {/* منطقة الموتوسيكل */}
      <div className="relative z-10 mb-8">
        {/* الموتوسيكل */}
        <div className="motorcycle-container">
          <svg viewBox="0 0 200 120" className="w-48 h-32 sm:w-64 sm:h-40" fill="none">
            {/* العجلة الخلفية */}
            <g className="wheel-back">
              <circle cx="45" cy="85" r="22" stroke="#333" strokeWidth="4" fill="#1a1a1a" />
              <circle cx="45" cy="85" r="14" stroke="#555" strokeWidth="2" fill="none" />
              <circle cx="45" cy="85" r="5" fill="#888" />
              {/* خطوط العجلة */}
              <line x1="45" y1="63" x2="45" y2="75" stroke="#666" strokeWidth="2" />
              <line x1="45" y1="95" x2="45" y2="107" stroke="#666" strokeWidth="2" />
              <line x1="23" y1="85" x2="35" y2="85" stroke="#666" strokeWidth="2" />
              <line x1="55" y1="85" x2="67" y2="85" stroke="#666" strokeWidth="2" />
            </g>

            {/* العجلة الأمامية */}
            <g className="wheel-front">
              <circle cx="155" cy="85" r="22" stroke="#333" strokeWidth="4" fill="#1a1a1a" />
              <circle cx="155" cy="85" r="14" stroke="#555" strokeWidth="2" fill="none" />
              <circle cx="155" cy="85" r="5" fill="#888" />
              {/* خطوط العجلة */}
              <line x1="155" y1="63" x2="155" y2="75" stroke="#666" strokeWidth="2" />
              <line x1="155" y1="95" x2="155" y2="107" stroke="#666" strokeWidth="2" />
              <line x1="133" y1="85" x2="145" y2="85" stroke="#666" strokeWidth="2" />
              <line x1="165" y1="85" x2="177" y2="85" stroke="#666" strokeWidth="2" />
            </g>

            {/* جسم الموتوسيكل */}
            <path
              d="M45 85 L60 70 L100 65 L130 60 L155 85"
              stroke="#333"
              strokeWidth="4"
              fill="none"
            />

            {/* المقعد */}
            <ellipse cx="85" cy="55" rx="20" ry="8" fill="#8B4513" />

            {/* صندوق التوصيل */}
            <rect
              x="55"
              y="25"
              width="35"
              height="28"
              rx="3"
              fill="#22c55e"
              stroke="#16a34a"
              strokeWidth="2"
            />
            <text x="72.5" dy="44" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">
              توصيل
            </text>

            {/* المقود */}
            <line x1="130" y1="60" x2="145" y2="40" stroke="#333" strokeWidth="4" />
            <line x1="135" y1="42" x2="155" y2="42" stroke="#333" strokeWidth="4" />

            {/* المحرك */}
            <rect x="70" y="68" width="30" height="18" rx="3" fill="#444" />

            {/* السائق */}
            <g className="driver">
              {/* الجسم */}
              <ellipse cx="100" cy="45" rx="12" ry="15" fill="#22c55e" />
              {/* الرأس مع الخوذة */}
              <circle cx="100" cy="22" r="14" fill="#ef4444" />
              <ellipse cx="100" cy="26" rx="10" ry="6" fill="#fcd34d" />
              {/* حزام الخوذة */}
              <path d="M88 28 Q100 35 112 28" stroke="#333" strokeWidth="2" fill="none" />
              {/* اليد على المقود */}
              <circle cx="130" cy="50" r="5" fill="#fcd34d" />
              <line x1="112" y1="45" x2="125" y2="50" stroke="#22c55e" strokeWidth="6" />
            </g>

            {/* الضوء الأمامي */}
            <ellipse cx="160" cy="55" rx="5" ry="8" fill="#fef08a" className="animate-pulse" />

            {/* أثر الدخان */}
            <g className="smoke">
              <circle cx="25" cy="80" r="4" fill="#9ca3af" opacity="0.6" />
              <circle cx="15" cy="75" r="3" fill="#9ca3af" opacity="0.4" />
              <circle cx="8" cy="78" r="2" fill="#9ca3af" opacity="0.2" />
            </g>
          </svg>
        </div>
      </div>

      {/* الطريق المتحرك */}
      <div className="relative w-full h-32 overflow-hidden">
        {/* الأرض/العشب */}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-green-600 to-green-500" />

        {/* الطريق */}
        <div className="absolute bottom-8 left-0 right-0 h-24 bg-gray-700">
          {/* خطوط الطريق المتحركة */}
          <div className="road-lines">
            <div className="road-line" />
            <div className="road-line" />
            <div className="road-line" />
            <div className="road-line" />
            <div className="road-line" />
            <div className="road-line" />
            <div className="road-line" />
            <div className="road-line" />
          </div>

          {/* حواف الطريق */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-white opacity-80" />
          <div className="absolute bottom-0 left-0 right-0 h-2 bg-white opacity-80" />
        </div>
      </div>

      {/* الستايل */}
      <style>{`
        /* حركة الموتوسيكل للأعلى والأسفل */
        .motorcycle-container {
          animation: bounce 0.3s ease-in-out infinite;
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        /* دوران العجلات */
        .wheel-back, .wheel-front {
          transform-origin: center;
          animation: spin 0.3s linear infinite;
        }

        .wheel-back {
          transform-origin: 45px 85px;
        }

        .wheel-front {
          transform-origin: 155px 85px;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        /* حركة الدخان */
        .smoke {
          animation: smoke-move 0.5s ease-out infinite;
        }

        @keyframes smoke-move {
          0% { transform: translateX(0); opacity: 1; }
          100% { transform: translateX(-20px); opacity: 0; }
        }

        /* خطوط الطريق المتحركة */
        .road-lines {
          position: absolute;
          top: 50%;
          left: 0;
          display: flex;
          gap: 60px;
          animation: road-move 0.5s linear infinite;
          transform: translateY(-50%);
        }

        .road-line {
          width: 60px;
          height: 6px;
          background: #fbbf24;
          border-radius: 2px;
          flex-shrink: 0;
        }

        @keyframes road-move {
          0% { transform: translateX(0) translateY(-50%); }
          100% { transform: translateX(-120px) translateY(-50%); }
        }

        /* الغيوم */
        .cloud {
          position: absolute;
          background: white;
          border-radius: 50%;
          opacity: 0.9;
        }

        .cloud::before,
        .cloud::after {
          content: '';
          position: absolute;
          background: white;
          border-radius: 50%;
        }

        .cloud-1 {
          width: 80px;
          height: 30px;
          top: 20%;
          left: -100px;
          animation: cloud-move 15s linear infinite;
        }
        .cloud-1::before {
          width: 50px;
          height: 40px;
          top: -20px;
          left: 15px;
        }
        .cloud-1::after {
          width: 40px;
          height: 30px;
          top: -10px;
          left: 45px;
        }

        .cloud-2 {
          width: 100px;
          height: 35px;
          top: 30%;
          left: -150px;
          animation: cloud-move 20s linear infinite;
          animation-delay: 5s;
        }
        .cloud-2::before {
          width: 60px;
          height: 50px;
          top: -25px;
          left: 20px;
        }
        .cloud-2::after {
          width: 50px;
          height: 35px;
          top: -15px;
          left: 55px;
        }

        .cloud-3 {
          width: 70px;
          height: 25px;
          top: 15%;
          left: -80px;
          animation: cloud-move 12s linear infinite;
          animation-delay: 8s;
        }
        .cloud-3::before {
          width: 45px;
          height: 35px;
          top: -18px;
          left: 12px;
        }
        .cloud-3::after {
          width: 35px;
          height: 25px;
          top: -8px;
          left: 40px;
        }

        @keyframes cloud-move {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(100vw + 200px)); }
        }

        /* حركة السائق الخفيفة */
        .driver {
          animation: driver-lean 0.6s ease-in-out infinite;
        }

        @keyframes driver-lean {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(1deg); }
        }
      `}</style>
    </div>
  )
}

export default DeliveryLoadingAnimation
