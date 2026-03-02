class ParameterDefinition < ApplicationRecord
  belongs_to :recipe

  validates :name, presence: true
  validates :label, presence: true
  validates :param_type, presence: true, inclusion: { in: %w[range number select color toggle] }
  validates :default_value, presence: true

  def to_stimulus_data
    {
      name: name,
      label: label,
      type: param_type,
      default: default_value,
      min: min_value,
      max: max_value,
      step: step,
      options: options,
      unit: unit
    }.compact
  end
end
