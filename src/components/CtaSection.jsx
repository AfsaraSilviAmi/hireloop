import { Button } from '@heroui/react';
import Image from 'next/image';
import React from 'react';

const CtaSection = () => {
    return (
        <div>
             <section className="relative overflow-hidden min-h-125 max-w-7xl mx-auto">
      {/* Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-10 -translate-x-1/2"
          style={{
            width: "1000px",
            height: "450px",
            background:
              "radial-gradient(ellipse at center, rgba(48,43,132,0.9) 0%, rgba(48,43,132,0.55) 40%, rgba(48,43,132,0.2) 60%, transparent 80%)",
            filter: "blur(50px)",
          }}
        />

        <Image
          src="/cta-bg.png"
          alt="CTA Background"
          fill
          priority
          className="object-cover object-top"
        />

        <div className="absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[500px] max-w-7xl items-center justify-center px-6">
        <div className="max-w-3xl text-center">
          <h2 className="text-4xl font-semibold leading-tight md:text-6xl">
            Your next role is
            <br />
            already looking for you
          </h2>

          <p className="mt-5 text-sm text-gray-400 md:text-base">
            Build a profile in three minutes. The matches start arriving
            tomorrow morning.
          </p>

          <div className="mt-8 flex items-center justify-center gap-4">
            <Button className="bg-white px-6 text-black rounded-lg">
              Create a free account
            </Button>

            <Button
              variant="bordered"
              className="border-white/20 bg-white/5 px-6 text-white rounded-lg"
            >
              View pricing
            </Button>
          </div>
        </div>
      </div>
    </section>
        </div>
    );
};

export default CtaSection;