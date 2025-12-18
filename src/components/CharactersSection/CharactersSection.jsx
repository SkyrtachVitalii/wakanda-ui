import { CHARACTERS } from "../../constants";
import './CharactersSection.css';

const CharactersSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center py-20 overflow-hidden z-40">
      <div className="container mx-auto px-6 mb-12 relative z-10">
        <h2 className="text-4xl md:text-6xl font-cyber font-bold text-white mb-2 drop-shadow-[0_0_10px_rgba(102,252,241,0.5)]">
          Wakanda <span className="text-neon-cyan">Files</span>
        </h2>
        <div className="flex items-center gap-4">
          <div className="w-12 h-[2px] bg-neon-green"></div>
          <p className="text-neon-green tracking-widest uppercase text-sm font-body">
            Restricted Access // Level 5
          </p>
        </div>
      </div>

      <div className="flex gap-6 px-6 md:px-20 overflow-x-auto pb-10 scrollbar-hide">
        {CHARACTERS.map((char) => (
          <div
            key={char.id}
            className="min-w-[300px] h-[400px] border border-neon-cyan/30 bg-wakanda-gray/20 backdrop-blur-sm flex flex-col items-center justify-center p-4 hover:border-neon-cyan transition-colors cursor-pointer"
          >
            <h3 className="text-2xl font-cyber text-white uppercase tracking-wider">
              {char.name}
            </h3>
            <p className="text-neon-cyan text-xs tracking-widest mt-2">
              {char.role}
            </p>
            <div className="mt-4 text-[10px] text-gray-500 font-mono">
              IMAGE PLACEHOLDER
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CharactersSection;
