module.exports = {
    create: function (context) {
        return {
            Literal(node) {
                if (typeof node.value === 'string' && node.parent.type !== 'JSXElement') {
                    context.report({
                        node,
                        message: 'Text strings must be rendered within a <Text> component.',
                    });
                }
            },
        };
    },
};
