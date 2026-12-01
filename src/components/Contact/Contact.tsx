
import { useState } from 'react';
import type {
  ChangeEvent,
  FocusEvent,
  SubmitEvent,
  HTMLInputTypeAttribute
} from 'react';

import { useSectionView } from '../../hooks/useSectionView.js';
import type { SectionProps } from '../../types.d.ts';

import './contact.css';

const CONTACT_EMAIL = 'contacto@svlsoluciones.com.ar';

const SERVICE_OPTIONS = [
  'SCAN to BIM',
  'CAD to BIM'
] as const;

const FIELD_STYLES = `
  w-full min-w-0
  text-[4cqw] leading-tight
  px-[2.5cqw] py-[1.25cqw]
  rounded-[3cqw]
`;

type FieldElement =
  | HTMLInputElement
  | HTMLSelectElement
  | HTMLTextAreaElement;

interface BaseFieldProps {
  id: string;
  label: string;
  name: string;
  required?: boolean;
  ignoreErrors?: boolean;
}

type FieldProps = BaseFieldProps & (
  | {
    htmlElement: 'input';
    type?: HTMLInputTypeAttribute;
    placeholder?: string;
    autoComplete?: string;
  }
  | {
    htmlElement: 'select';
    options: readonly string[];
  }
  | {
    htmlElement: 'textarea';
    placeholder?: string;
    autoComplete?: string;
  }
);

function validateField(element: FieldElement): string {
  element.setCustomValidity('');

  if (element.required && !element.value.trim()) {
    const message = 'Este campo es obligatorio';

    element.setCustomValidity(message);

    return message;
  }

  if (element.validity.typeMismatch) {
    return 'Ingresá un email válido';
  }

  return element.validity.valid
    ? ''
    : element.validationMessage;
}

function Field(props: FieldProps) {
  const {
    id,
    label,
    name,
    htmlElement,
    required = true,
    ignoreErrors = false
  } = props;

  const [touched, setTouched] = useState(false);
  const [error, setError] = useState('');

  const showError = touched && !ignoreErrors && Boolean(error);

  function handleChange(event: ChangeEvent<FieldElement>) {
    const message = validateField(event.currentTarget);

    if (touched) {
      setError(message);
    }
  }

  function handleBlur(event: FocusEvent<FieldElement>) {
    setTouched(true);
    setError(validateField(event.currentTarget));
  }

  const commonProps = {
    id,
    name,
    required,
    className: FIELD_STYLES,
    onChange: handleChange,
    onBlur: handleBlur,
    'aria-invalid': showError,
    'aria-describedby': showError ? `${id}-error` : undefined
  };

  function renderElement() {
    switch (props.htmlElement) {
      case 'input':
        return (
          <input
            {...commonProps}
            type={props.type ?? 'text'}
            placeholder={props.placeholder}
            autoComplete={props.autoComplete}
          />
        );

      case 'select':
        return (
          <select {...commonProps}>
            {props.options.map(option => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        );

      case 'textarea':
        return (
          <textarea
            {...commonProps}
            placeholder={props.placeholder}
            autoComplete={props.autoComplete}
            className={`
              ${FIELD_STYLES}
              h-[18cqw] resize-none overflow-y-auto
            `}
          />
        );
    }
  }

  return (
    <div className="flex flex-col min-w-0">
      <label
        htmlFor={id}
        className="
          text-custom-white/90
          text-[3.75cqw] leading-[1.2]
          mb-[1cqw] gap-[1cqw]
          flex items-center
        "
      >
        {label}

        {required && (
          <span className="text-red-500" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {renderElement()}

      {showError && (
        <p
          id={`${id}-error`}
          className="text-red-500 text-[2.5cqw] mt-[0.5cqw]"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}

function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
  event.preventDefault();

  const form = event.currentTarget;

  const fields = form.querySelectorAll<FieldElement>(
    'input:not([type="submit"]), select, textarea'
  );

  fields.forEach(validateField);

  if (!form.reportValidity()) return;

  const formData = new FormData(form);

  const getValue = (name: string) =>
    String(formData.get(name) ?? '').trim();

  const name = getValue('name');
  const serviceType = getValue('serviceType');
  const email = getValue('email');
  const message = getValue('message');

  const subject = `Consulta de ${name}`;

  const body = [
    `Nombre: ${name}`,
    `Tipo: ${serviceType}`,
    `Email: ${email}`,
    '',
    'Mensaje:',
    message
  ].join('\n');

  window.location.href =
    `mailto:${CONTACT_EMAIL}` +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;
}

export function Contact({ setActiveSection }: SectionProps) {
  const ref = useSectionView('contact', setActiveSection);

  return (
    <section
      id="contact"
      ref={ref}
      className="
        flex flex-col justify-center items-center
        min-h-dvh relative px-5
      "
    >
      <h2 className="
        animation-from-bottom-to-top
        text-custom-white text-7xl my-7
      ">
        ¿Estás listo?
      </h2>

      <div className="@container w-full max-w-170 z-10">
        <form
          className="
            animation-from-bottom-to-top
            flex flex-col w-full
            p-[5cqw] gap-[2.5cqw]
            rounded-[4cqw]
          "
          onSubmit={handleSubmit}
        >
          <div className="
            grid
            grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]
            gap-[2.5cqw]
          ">
            <Field
              label="Nombre"
              placeholder="John Doe"
              type="text"
              id="formName"
              name="name"
              htmlElement="input"
              autoComplete="name"
            />

            <Field
              label="Tipo"
              htmlElement="select"
              id="formSelect"
              name="serviceType"
              options={SERVICE_OPTIONS}
              ignoreErrors
            />
          </div>

          <Field
            label="Email"
            placeholder="example@domain.com"
            type="email"
            id="formEmail"
            name="email"
            htmlElement="input"
            autoComplete="email"
          />

          <Field
            label="Mensaje"
            placeholder="¡Hola! Quisiera contactarme para..."
            id="formMessage"
            name="message"
            htmlElement="textarea"
          />

          <input
            type="submit"
            className="
              bg-green-400
              rounded-[3cqw]
              text-[4cqw]
              leading-tight
              py-[1.25cqw]
              mt-[2.5cqw]
              hover:-translate-y-1
              hover:glow
              transition-transform
              cursor-pointer
            "
            value="Contactar"
          />
        </form>
      </div>

      <img
        src="assets/img/contact-gradient.png"
        alt=""
        loading="lazy"
        decoding="async"
        className="
          absolute bottom-0 z-0 w-full
          opacity-80 hover:opacity-100
          transition-opacity
          brightness-100 hover:brightness-125
        "
      />
    </section>
  );
}
