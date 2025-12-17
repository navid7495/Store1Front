import React from 'react';
import { Check } from 'lucide-react';

const CheckoutStepper = ({ currentStep = 1 }) => {
  const steps = [
    { id: 1, name: 'اطلاعات ارسال', description: 'آدرس و مشخصات' },
    { id: 2, name: 'روش پرداخت', description: 'انتخاب نحوه پرداخت' },
    { id: 3, name: 'بررسی سفارش', description: 'تایید نهایی' },
    { id: 4, name: 'تأیید سفارش', description: 'سفارش تکمیل شد' },
  ];

  const getStepStatus = (stepId) => {
    if (stepId < currentStep) return 'complete';
    if (stepId === currentStep) return 'current';
    return 'upcoming';
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <div className="flex items-center justify-between">
        {steps.map((step, stepIdx) => {
          const status = getStepStatus(step.id);
          const isLast = stepIdx === steps.length - 1;

          return (
            <div key={step.id} className="flex items-center">
              {/* Step Circle */}
              <div className="flex items-center">
                <div
                  className={`
                    flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-medium
                    ${status === 'complete'
                      ? 'border-primary-600 bg-primary-600 text-white'
                      : status === 'current'
                      ? 'border-primary-600 bg-white text-primary-600'
                      : 'border-gray-300 bg-white text-gray-500'
                    }
                  `}
                >
                  {status === 'complete' ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    step.id
                  )}
                </div>
                <div className="mr-3 min-w-0 flex-1">
                  <p
                    className={`
                      text-sm font-medium
                      ${status === 'complete' || status === 'current'
                        ? 'text-gray-900'
                        : 'text-gray-500'
                      }
                    `}
                  >
                    {step.name}
                  </p>
                  <p className="text-xs text-gray-500">{step.description}</p>
                </div>
              </div>

              {/* Connector Line */}
              {!isLast && (
                <div
                  className={`
                    mx-4 h-0.5 w-16
                    ${status === 'complete' ? 'bg-primary-600' : 'bg-gray-300'}
                  `}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CheckoutStepper;