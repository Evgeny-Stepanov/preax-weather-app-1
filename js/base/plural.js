const ruPlural = new Intl.PluralRules("ru-RU");

export const DEGREES_PLURAL_FORMS = {
  one: "градус",
  few: "градуса",
  many: "градусов",
  other: "градуса",
};

export const PERCENTS_PLURAL_FORMS = {
  one: "процент",
  few: "процента",
  many: "процентов",
  other: "процента",
};

export const MILLIMETERS_PLURAL_FORMS = {
  one: "миллиметр",
  few: "миллиметра",
  many: "миллиметров",
  other: "миллиметра",
};

export const KILOMETERS_PLURAL_FORMS = {
  one: "километр",
  few: "километра",
  many: "километров",
  other: "километра",
};

export const METERS_PLURAL_FORMS = {
  one: "метр",
  few: "метра",
  many: "метров",
  other: "метра",
};

export const pluralize = (number, pluralForms) => {
  const category = ruPlural.select(number);
  return pluralForms[category] ?? pluralForms.many;
};
