import chalk from 'chalk';
import dayjs from 'dayjs';

const ahora = dayjs().format('DD/MM/YYYY HH:mm:ss');

console.log(chalk.green('✅ ¡Bienvenido a mi aplicación Node.js!'));
console.log(chalk.yellow(`📅 Fecha y hora actual: ${ahora}`));
