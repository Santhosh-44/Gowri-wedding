import React, { useState, useEffect } from 'react';
import { differenceInDays, differenceInMonths, differenceInYears, differenceInHours, differenceInMinutes, differenceInSeconds } from 'date-fns';
import { Clock } from 'lucide-react';

export default function Countdown() {
  const weddingDate = new Date('2024-02-14T00:00:00'); // Assuming a past date to count up from
  
  const [timeSince, setTimeSince] = useState({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      
      let years = differenceInYears(now, weddingDate);
      let tempDate = new Date(weddingDate);
      tempDate.setFullYear(tempDate.getFullYear() + years);
      
      let months = differenceInMonths(now, tempDate);
      tempDate.setMonth(tempDate.getMonth() + months);
      
      let days = differenceInDays(now, tempDate);
      tempDate.setDate(tempDate.getDate() + days);
      
      let hours = differenceInHours(now, tempDate);
      tempDate.setHours(tempDate.getHours() + hours);
      
      let minutes = differenceInMinutes(now, tempDate);
      tempDate.setMinutes(tempDate.getMinutes() + minutes);
      
      let seconds = differenceInSeconds(now, tempDate);

      // Handle negative cases if wedding is in the future
      if (now < weddingDate) {
         setTimeSince({ years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 });
         return;
      }

      setTimeSince({ years, months, days, hours, minutes, seconds });
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const totalDays = differenceInDays(new Date(), weddingDate);

  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gold/5 dark:bg-gold/10 -skew-y-3 transform origin-top-left z-0" />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <Clock className="w-12 h-12 mx-auto text-gold mb-4 opacity-80" />
          <h2 className="font-heading text-4xl md:text-5xl text-gold mb-4">Time Together</h2>
          <p className="text-gray-600 dark:text-gray-300 font-light tracking-widest uppercase text-sm">
            Every second counts
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-12">
          {[
            { label: 'Years', value: timeSince.years },
            { label: 'Months', value: timeSince.months },
            { label: 'Days', value: timeSince.days },
            { label: 'Hours', value: timeSince.hours },
          ].map((item, idx) => (
            <div key={idx} className="glass-card p-6 md:p-8 rounded-3xl text-center flex flex-col justify-center items-center">
              <span className="font-heading text-4xl md:text-6xl text-gold mb-2 block">{item.value}</span>
              <span className="text-sm tracking-widest uppercase text-gray-500 dark:text-gray-400 font-medium">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-xl md:text-2xl font-light text-gray-700 dark:text-gray-200">
            A beautiful journey of <span className="font-heading text-gold font-bold">{totalDays > 0 ? totalDays : 0}</span> days, 
            and forever to go.
          </p>
        </div>
      </div>
    </section>
  );
}
