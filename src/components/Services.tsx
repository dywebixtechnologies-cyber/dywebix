import React from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { projects, services } from '../../studio-pages';

export function Services({ onSelectService }: { onSelectService: (name: string) => void }) {
  return (
    <section id="services-section" className="bg-white border-t border-slate-200 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-between items-end gap-4 mb-10">
          <div>
            <span className="text-xs uppercase tracking-widest text-blue-700">Services</span>
            <h2 className="font-display text-4xl md:text-5xl tracking-tight mt-3">What do you want to build?</h2>
          </div>
          <a href="/services/" className="text-sm text-blue-700 hover:underline">Explore all services →</a>
        </div>
        <div className="grid lg:grid-cols-2 gap-x-12">
          {services.map((service,i) => (
            <div key={service.slug} className="border-t border-slate-200 py-7">
              <a href={'/services/'+service.slug+'/'} className="group block">
                <div className="flex items-start gap-4">
                  <span className="font-mono text-xs text-blue-700 mt-1.5">0{i+1}</span>
                  <h3 className="font-display text-2xl tracking-tight group-hover:text-blue-700">{service.title}</h3>
                  <ArrowUpRight className="ml-auto w-5 shrink-0 group-hover:text-blue-700" />
                </div>
                <p className="pl-8 mt-3 text-slate-600 text-sm leading-relaxed">{service.summary}</p>
              </a>
              <button onClick={() => onSelectService(service.title)}
                className="ml-8 mt-4 cursor-pointer text-xs font-semibold text-blue-700 hover:underline"
                aria-label={'Request a quote for '+service.title}>Request a quote</button>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-end justify-between gap-5 mt-16 mb-8">
          <h2 className="font-display text-4xl md:text-5xl tracking-tight">Project case studies</h2>
          <a className="text-blue-700 text-sm hover:underline" href="/case-studies/">View all projects →</a>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {projects.map((project,i) => (
            <a key={project.slug} href={'/case-studies/'+project.slug+'/'}
              className={(i===0?'bg-slate-950 text-white':'bg-blue-50 text-slate-950')+' flex flex-col p-7 rounded-xl hover:underline underline-offset-4'}>
              <span className="uppercase tracking-widest text-xs">{['Assessment platform','Retail portfolio','Business website'][i]}</span>
              <h3 className="text-2xl font-display leading-tight mt-10 mb-4">{project.title}</h3>
              <p className="text-sm leading-relaxed opacity-85 mb-8">{project.summary}</p>
              <span className="text-sm mt-auto flex gap-3 items-center">Read case study <ArrowRight size={16}/></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
