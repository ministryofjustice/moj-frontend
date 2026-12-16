### Container

| Name | Type     | Required | Description                                                                                          |
| ---- | -------- | -------- | ---------------------------------------------------------------------------------------------------- |
| data | RoshData | Yes      | Rosh data object containing an `assessment`. See [data](#data).                                      |

### data

| Name       | Type          | Required | Description                                                                                          |
| ---------- | ------------- | -------- | ---------------------------------------------------------------------------------------------------- |
| assessment | RoshAssessment | Yes     | The latest ROSH assessment. When missing or `null`, the badge renders nothing. See [assessment](#assessment). |

### assessment

| Name        | Type           | Required | Description                                                                                          |
| ----------- | -------------- | -------- | ---------------------------------------------------------------------------------------------------- |
| overallRisk | string \| null | Yes      | Risk band to display. One of `LOW`, `MEDIUM`, `HIGH`, or `VERY HIGH`. When `null`, the badge shows `UNKNOWN`. |

