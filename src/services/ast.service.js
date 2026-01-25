
/**
 * AST Service
 * -----------
 * - Parses JS/TS using Babel parser
 * - Detects added/modified/removed functions
 */
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;

exports.extractFunctions = (code) => {
  const ast = parser.parse(code, { sourceType: 'module', plugins: ['typescript', 'jsx'] });
  const functions = [];

  traverse(ast, {
    Function(path) {
      functions.push({
        name: path.node.id?.name || 'anonymous',
        loc: path.node.loc
      });
    }
  });

  return functions;
};
