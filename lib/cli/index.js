var parse = require('./parse');

/**
 * Converts a string to command line args, in particular
 * groups together quoted values.
 * This is a utility function to allow calling nodemon as a required
 * library, but with the CLI args passed in (instead of an object).
 *
 * @param  {String} string
 * @return {Array}
 */
function stringToArgs(string) {
  var args = [];

  var parts = string.split(' ');
  var length = parts.length;
  var i = 0;
  var open = false;
  var grouped = '';
  var lead = '';

  for (; i < length; i++) {
    lead = leadingCharacter(parts[i]);
    if (lead === '"' || lead === '\'') {
      open = lead;
      grouped = parts[i].substring(1);
    } else if (open && endsQuote(parts[i], open)) {
      open = false;
      grouped += ' ' + parts[i].slice(0, -1);
      args.push(grouped);
    } else if (open) {
      grouped += ' ' + parts[i];
    } else {
      args.push(parts[i]);
    }
  }

  return args;
}

module.exports = {
  parse: function (argv) {
    if (typeof argv === 'string') {
      argv = stringToArgs(argv);
    }

    return parse(argv);
  },
};

/**
 * @param {string} part
 * @returns {string}
 * @ensures part.startsWith(result)
 * @ensures result.length === (part.length === 0 ? 0 : 1)
 */
function leadingCharacter(part) {
  return part.substring(0, 1);
}

/**
 * @param {string} part
 * @param {string} open
 * @returns {boolean}
 * @requires open.length === 1
 * @ensures result === part.endsWith(open)
 */
function endsQuote(part, open) {
  return part.slice(-1) === open;
}
