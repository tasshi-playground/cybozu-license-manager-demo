const {isMatchName, createConfig} = require("@cybozu/license-manager");

const config = createConfig({
    packageManager: "pnpm",
    extract: {
        output: "./3rd-party-licenses.json",
    },
    overrideLicenseText: (dep) => {
        for (const packageName of OVERRIDE_LICENSES_TEXT) {
            if (isMatchName(dep, packageName)) {
                return "License Text Not Found";
            }
        }
        return undefined;
    },
});

const OVERRIDE_LICENSES_TEXT = [
    // ライセンス情報がないものを一旦ダミーのテキストで置き換える
    "assert-plus",
    "bplist-parser",
    "cookie-signature",
    "eastasianwidth",
    "endent",
    "err-code",
    "http-proxy-agent",
    "imurmurhash",
    "socks-proxy-agent",
    "@npmcli/node-gyp",
    "dep-graph",
    "spdx-exceptions",
    "spdx-license-ids",
    "agent-base",
    "https-proxy-agent",
]

module.exports = config;
