import Image from 'next/image'

type Props = {
  data: {
    name: string;
    brief: string;
    heroButtons: Array<{
      id: number;
      text: string;
      icon: string;
    }>;
  };
};

export default function Hero({ data }: Props) {
  return (
    <div className="py-12 lg:py-20 px-6 lg:px-16">
      <div className="w-full max-w-full">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-16 lg:gap-32">
          {/* Left Content - Text */}
          <div className="flex-1 max-w-xl space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight">
                Hello,
              </h1>
              <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight">
                I'm {data.name}
              </h1>
            </div>
            
            {/* Description */}
            <p className="text-xl lg:text-2xl text-gray-600 leading-relaxed">
              {data.brief}
            </p>
            
            {/* Contact Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 pt-4">
              {data.heroButtons.map((button) => (
                <button 
                  key={button.id}
                  className="group flex items-center justify-center gap-3 px-8 py-4 bg-gray-100 hover:bg-gray-200 rounded-full transition-all duration-300 ease-in-out transform hover:scale-105 min-w-[200px]"
                >
                  <span className="text-gray-700 font-medium text-lg">{button.text}</span>
                  <span className="text-gray-500 group-hover:translate-x-1 transition-transform text-xl">{button.icon}</span>
                </button>
              ))}
            </div>
          </div>
          
          {/* Right Content - Profile Image */}
          <div className="flex-shrink-0 lg:self-start lg:mr-16">
            <div className="relative w-64 h-64 lg:w-80 lg:h-80">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 rounded-3xl"></div>
              <div className="absolute inset-3 bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl flex items-center justify-center overflow-hidden">
                <Image
                  src="/ethan_animated.jpeg"
                  alt={`${data.name} - Profile Picture`}
                  width={320}
                  height={320}
                  className="w-full h-full object-cover rounded-2xl"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
