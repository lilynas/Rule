# 自定 Clash 分流规则
主要目的是保证`copilot`,`Gemini`,`Coze`等平台能够正常使用。

## AI 域名订阅

| 客户端 | 订阅地址 |
| --- | --- |
| SmartDNS | https://raw.githubusercontent.com/lilynas/Rule/main/ai/smartdns.list |
| SwitchyOmega / ZeroOmega | https://raw.githubusercontent.com/lilynas/Rule/main/ai/switchy.txt |

### SmartDNS

使用支持定时下载的管理界面时，选择「域名列表」，填入订阅地址，启用自动更新并关联到目标 DNS 服务器组。

手动配置时，将列表定时下载到 `/etc/smartdns/ai.list`，在 `smartdns.conf` 中添加以下两行。把 `proxy` 换成已有的 DNS 服务器组名，文件更新后重新加载 SmartDNS。

```conf
domain-set -name ai -type list -file /etc/smartdns/ai.list
nameserver /domain-set:ai/proxy
```

### SwitchyOmega / ZeroOmega

在「自动切换」里添加在线规则列表，格式选 `Switchy`。填入订阅地址，点击「立即更新情景模式」，为「规则列表规则」选择代理，按需设置默认情景模式并保存。需要定期刷新时，在扩展中设置更新间隔。

### 数据来源与同步

[GitHub Actions](https://github.com/lilynas/Rule/actions/workflows/sync-ai.yml) 每 4 小时检查一次 [DustinWin 的 ai.list](https://raw.githubusercontent.com/DustinWin/ruleset_geodata/refs/heads/mihomo-ruleset/ai.list)，也可手动运行。仅当转换结果有变化时提交。下载失败、列表为空或遇到不支持的规则时，保留上一版。客户端的刷新周期单独设置。

如果公开仓库连续 60 天没有活动，[GitHub 会停用定时工作流](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/disable-and-enable-workflows)。可在 Actions 中打开 `Sync AI subscriptions`，点击 `Enable workflow` 恢复同步。

| 匹配范围 | Mihomo 上游 | SmartDNS | Switchy |
| --- | --- | --- | --- |
| 仅指定域名 | `api.example.com` | `-.api.example.com` | `api.example.com` |
| 指定域名及所有子域名 | `+.example.com` | `example.com` | `*.example.com` |

`ai/` 下的两份订阅由[转换脚本](scripts/convert-ai.mjs)生成，沿用[上游](https://github.com/DustinWin/ruleset_geodata)的 [GPL-3.0 许可证](ai/LICENSE)。原有的 `ai.yaml` 独立维护。
