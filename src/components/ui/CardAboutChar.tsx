type Char = "Ko" | "Fa";

interface Props {
    char: Char,
    bgImgSrc: string,
    charImgSrc: string,
}

export default function CardAboutChar({ char, bgImgSrc, charImgSrc }: Props) {
    return (
        <article
            className="w-full h-max flex flex-col md:flex-row items-center bg-cover bg-no-repeat p-4 sm:p-5"
            style={{ backgroundImage: `url('${bgImgSrc}')` }}
        >
            <div className="w-full md:w-[40%] flex justify-center items-center py-6 md:py-0">
                <img
                    key={charImgSrc}
                    className="w-48 h-48 sm:w-64 sm:h-64 md:w-96 md:h-96 lg:w-140 lg:h-140 object-contain animate-fade-in pointer-events-none"
                    src={charImgSrc}
                    alt={char}
                />
            </div>
            <div className="w-full md:w-[60%] h-max flex flex-col justify-center items-center px-4 py-8 sm:px-8 sm:py-12 md:px-10 md:py-20 backdrop-blur-xs text-slate-100 rounded-xl">
                <div className="w-max mb-3 sm:mb-5 text-center">
                    <h3 className="text-5xl sm:text-6xl lg:text-7xl 2xl:text-8xl font-bold">{char}</h3>
                    <h6 className="text-xl sm:text-2xl lg:text-3xl 2xl:text-4xl font-semibold underline underline-offset-8">
                        {char === "Ko" ? "Your Tech Buddy" : "Your Creative Educator"}
                    </h6>
                </div>
                <p className="text-base sm:text-xl lg:text-2xl 2xl:text-3xl mt-4 font-medium text-center md:text-left">
                    {char === "Ko"
                        ? `"Punya ide digital tapi bingung mulai dari mana secara teknis? Sini obrolin bareng Ko. Dari merancang sistem sampai maintenance, Ko siap bantu eksekusi idemu dengan sabar, teliti, dan sesuai kebutuhan."`
                        : `"Punya konten atau materi belajar yang berat dipahami? Fa siap bantu ubah jadi visual dan cerita yang lebih hidup, imajinatif, dan mudah dicerna siapa saja."`}
                </p>
            </div>
        </article>
    );
}