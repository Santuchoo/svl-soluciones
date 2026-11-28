import { useSectionView } from '../../hooks/useSectionView.js'
import { useAutoResizeTextarea } from '../../hooks/useAutoResizeTextarea.js';
import './contact.css'

import { useState } from "react";
import type { ChangeEvent, SubmitEvent, HTMLInputTypeAttribute } from 'react'
import type { SectionProps } from '../../types.d.ts'

interface FieldProps {
  autoComplete?: string
  htmlElement: 'input' | 'select' | 'textarea'
  id: string
  ignoreErrors: boolean
  label: string
  name: string
  options?: string[]
  placeholder?: string
  type?: HTMLInputTypeAttribute
}

function Field({ label, placeholder, type, id, name, htmlElement, options = [], autoComplete, ignoreErrors }: FieldProps) {
  const { ref: textareaRef, resize } = useAutoResizeTextarea(200);

  const [value, setValue] = useState("");
  const [touched, setTouched] = useState(false);

  const showError = touched && !ignoreErrors && value.trim() === "";

  function renderElement() {
    const commonProps = {
      id,
      name,
      value,
      onChange: (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setValue(event.currentTarget.value),
      onBlur: () => setTouched(true),
    };

    switch (htmlElement) {
      case "input":
        return (
          <input
            {...commonProps}
            type={type}
            placeholder={placeholder}
            autoComplete={autoComplete}
          />
        );

      case "select":
        return (
          <select {...commonProps}>
            {options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        );

      case "textarea":
        return (
          <textarea
            {...commonProps}
            ref={textareaRef}
            onInput={(event) => {
              resize();
              setValue(event.currentTarget.value);
            }}
            placeholder={placeholder}
            className="resize-none overflow-hidden"
            rows={1}
          />
        );

      default:
        return null;
    }
  }

  return (
    <div className="flex flex-col">
      <label htmlFor={id} className="text-custom-white/90 text-3xl mb-2 flex justify-start items-center gap-2">
        {label}
      </label>

      {renderElement()}

      {showError && (
        <p className="flex justify-center items-center mt-1 text-red-500 text-xl w-fit">
          Este campo es obligatorio
        </p>
      )}
    </div>
  );
}

export function Contact({ setActiveSection }: SectionProps) {
  const ref = useSectionView('contact', setActiveSection)

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') ?? '');
    const serviceType = String(formData.get('serviceType') ?? '');
    const email = String(formData.get('email') ?? '');
    const message = String(formData.get('message') ?? '');
    const subject = `Consulta de ${name}`;
    const body = [
      `Nombre: ${name}`,
      `Tipo: ${serviceType}`,
      `Email: ${email}`,
      '',
      'Mensaje:',
      message,
    ].join('\n');

    window.location.href = `mailto:contacto@svlsoluciones.com.ar?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section id="contact" ref={ref} className='flex flex-col justify-center items-center min-h-dvh relative'>
      <h2 className='animation-from-bottom-to-top text-custom-white text-8xl my-7'>¿Estás listo?</h2>
      <form className='animation-from-bottom-to-top p-10 mx-20 rounded-4xl flex flex-col gap-5 shrink z-10' onSubmit={handleSubmit}>
        <div className='flex gap-5'>
          <Field
            label='Nombre'
            placeholder='John Doe'
            type='text'
            id='formName'
            name='name'
            htmlElement='input'
            autoComplete='name'
            ignoreErrors={false}
          />
          <Field
            label='Tipo'
            htmlElement='select'
            id='formSelect'
            name='serviceType'
            options={['BIM', 'CAD to BIM']}
            ignoreErrors={true}
          />
        </div>
        <Field
          label='Email'
          placeholder='example@domain.com'
          type='email'
          id='formEmail'
          name='email'
          htmlElement='input'
          ignoreErrors={false}
        />
        <Field
          label='Mensaje'
          placeholder='Deja tu mensaje'
          id='formMessage'
          name='message'
          htmlElement='textarea'
          ignoreErrors={false}
        />
        <input type="submit" className='bg-green-400 rounded-3xl py-2.5 mt-5 hover:-translate-y-1 hover:glow transition-transform' value='Contactar' />
      </form>
      <img
        src="assets/img/contact-gradient.png"
        alt=""
        className='absolute bottom-0 z-0 w-full opacity-80 hover:opacity-100 transition-opacity brightness-100 hover:brightness-125'
      />
    </section>
  )
}
