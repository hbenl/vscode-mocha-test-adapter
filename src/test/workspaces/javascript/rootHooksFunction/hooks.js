exports.mochaHooks = async () => ({
	beforeAll() {
		global.valueDefinedByHook = 42;
	}
});
