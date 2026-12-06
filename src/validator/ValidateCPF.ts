import { registerDecorator, ValidationOptions, ValidationArguments } from 'class-validator';

export function ValidateCPF(cpf: string): boolean {
  if (!cpf || typeof cpf !== 'string') return false;
  const _cpf = cpf.replace(/\D/g, '');
  if (_cpf.length !== 11 || /^(\d)\1{10}$/.test(_cpf)) return false;

  let total = 0;
  for (let i = 0; i < 9; i++) {
    total += Number(_cpf[i]) * (10 - i);
  }
  let check = (total * 10) % 11;
  if (check === 10) check = 0;
  if (check !== Number(_cpf[9])) return false;

  total = 0;
  for (let i = 0; i < 10; i++) {
    total += Number(_cpf[i]) * (11 - i); // Corrigido: (11 - i)
  }
  let check2 = (total * 10) % 11;
  if (check2 === 10) check2 = 0; // Corrigido: zera se for 10
  if (check2 !== Number(_cpf[10])) return false; // Corrigido: compara com o 11º dígito

  return true;
}

export function IsCPF(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'isCPF',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: any, args: ValidationArguments) {
          return ValidateCPF(value);
        },
        defaultMessage(args: ValidationArguments) {
          return 'CPF inválido';
        },
      },
    });
  };
}
