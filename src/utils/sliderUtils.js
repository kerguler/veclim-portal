export function getSliderProps(field) {
  switch (field.scale) {
    case 'discrete':
      return {
        min: 0,
        max: Math.floor(field.max / field.step),
        step: 1,
        value: field.value === field.min
          ? 0
          : field.value / field.step,
      };

    case 'logarithmic':
      return {
        min: Math.log10(field.min),
        max: Math.log10(field.max),
        step: field.step ?? 0.01,
        value: Math.log10(field.value),
      };

    default:
      return {
        min: field.min,
        max: field.max,
        step: field.step ?? 1,
        value: field.value,
      };
  }
}

export function sliderToValue(position, field) {
  position = Number(position);

  switch (field.scale) {
    case 'discrete':
      return position === 0
        ? field.min
        : position * field.step;

    case 'logarithmic':
      return Number(Math.pow(10, position).toPrecision(4));

    default:
      return position;
  }
}