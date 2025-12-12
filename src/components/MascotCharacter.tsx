interface MascotCharacterProps {
  message?: string
}

export default function MascotCharacter({ message }: MascotCharacterProps) {
  return (
    <div className="animate-fade-in flex flex-col items-center gap-3">
      {/* Speech bubble */}
      {message && (
        <div className="bg-white rounded-2xl px-4 py-2 shadow-lg relative animate-scale-in">
          <p className="text-sm font-bold text-gray-800 whitespace-nowrap">{message}</p>
          {/* Tail */}
          <div className="absolute -bottom-2 left-6 w-4 h-4 bg-white rounded-full"></div>
        </div>
      )}

      {/* Animated Paw Print */}
      <div className="relative w-40 h-40 flex items-center justify-center">
        <style>
          {`
            @keyframes pawPress {
              0% {
                transform: translateY(-20px) scale(0.9);
                opacity: 0;
              }
              30% {
                transform: translateY(0px) scale(1);
                opacity: 1;
              }
              50% {
                transform: translateY(2px) scale(1.02);
                opacity: 1;
              }
              70% {
                transform: translateY(0px) scale(1);
                opacity: 1;
              }
              100% {
                transform: translateY(-20px) scale(0.9);
                opacity: 0;
              }
            }
            
            @keyframes toePress {
              0% {
                transform: translateY(-15px) scale(0.85);
                opacity: 0;
              }
              25% {
                transform: translateY(0px) scale(1);
                opacity: 1;
              }
              45% {
                transform: translateY(1px) scale(1.05);
                opacity: 1;
              }
              65% {
                transform: translateY(0px) scale(1);
                opacity: 1;
              }
              100% {
                transform: translateY(-15px) scale(0.85);
                opacity: 0;
              }
            }
            
            .paw-container {
              animation: pawPress 3s ease-in-out infinite;
            }
            
            .paw-center {
              transform-origin: center;
            }
            
            .paw-toe {
              animation: toePress 3s ease-in-out infinite;
              transform-origin: center;
            }
            
            .paw-toe-1 { animation-delay: 0.15s; }
            .paw-toe-2 { animation-delay: 0.1s; }
            .paw-toe-3 { animation-delay: 0.1s; }
            .paw-toe-4 { animation-delay: 0.15s; }
          `}
        </style>
        
        <svg
          width="140"
          height="140"
          viewBox="0 0 140 140"
          fill="none"
          className="filter drop-shadow-2xl"
        >
          {/* Main paw pad - center with outer border */}
          <g className="paw-container">
            <g className="paw-center">
              {/* Outer beige border */}
              <ellipse cx="70" cy="95" rx="28" ry="26" fill="#F5E6D3" />
              {/* Inner pink pad */}
              <ellipse cx="70" cy="95" rx="22" ry="20" fill="#FFB6D9" />
            </g>

            {/* Toe pads with beige borders and pink centers */}
            {/* Top left toe */}
            <g className="paw-toe paw-toe-1">
              <ellipse cx="35" cy="40" rx="14" ry="16" fill="#F5E6D3" />
              <ellipse cx="35" cy="40" rx="10" ry="12" fill="#FFB6D9" />
            </g>
            
            {/* Top middle-left toe */}
            <g className="paw-toe paw-toe-2">
              <ellipse cx="55" cy="25" rx="14" ry="17" fill="#F5E6D3" />
              <ellipse cx="55" cy="25" rx="10" ry="13" fill="#FFB6D9" />
            </g>
            
            {/* Top middle-right toe */}
            <g className="paw-toe paw-toe-3">
              <ellipse cx="85" cy="25" rx="14" ry="17" fill="#F5E6D3" />
              <ellipse cx="85" cy="25" rx="10" ry="13" fill="#FFB6D9" />
            </g>
            
            {/* Top right toe */}
            <g className="paw-toe paw-toe-4">
              <ellipse cx="105" cy="40" rx="14" ry="16" fill="#F5E6D3" />
              <ellipse cx="105" cy="40" rx="10" ry="12" fill="#FFB6D9" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  )
}
