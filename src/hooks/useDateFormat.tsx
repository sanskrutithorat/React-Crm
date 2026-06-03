import moment from 'moment';

const useDateFormat = () => {
  const hooks = () => {
    return {
      dateFormatter: (
        date: string | Date,
        format: string = 'DD-MM-YYYY'
      ) => {
        if (!date) return '';

        const dateObj =
          typeof date === 'object'
            ? date
            : new Date(date);

        // Invalid date check
        if (isNaN(dateObj.getTime())) {
          return '';
        }

        return moment(dateObj).format(format);
      },
    };
  };

  return hooks;
};

export default useDateFormat;