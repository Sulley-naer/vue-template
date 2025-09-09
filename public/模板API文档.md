# 全局公共参数

**全局Header参数**

| 参数名   | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| -------- | ------ | -------- | -------- | -------- |
| 暂无参数 |

**全局Query参数**

| 参数名   | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| -------- | ------ | -------- | -------- | -------- |
| 暂无参数 |

**全局Body参数**

| 参数名   | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| -------- | ------ | -------- | -------- | -------- |
| 暂无参数 |

**全局认证方式**

> 无需认证

# 状态码说明

| 状态码   | 中文描述 |
| -------- | -------- |
| 暂无参数 |

# 模板

> 创建人: 0120suileyan

> 更新人: 0120suileyan

> 创建时间: 2025-09-08 14:08:24

> 更新时间: 2025-09-08 14:08:24

```text
暂无描述
```

**目录Header参数**

| 参数名   | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| -------- | ------ | -------- | -------- | -------- |
| 暂无参数 |

**目录Query参数**

| 参数名   | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| -------- | ------ | -------- | -------- | -------- |
| 暂无参数 |

**目录Body参数**

| 参数名   | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| -------- | ------ | -------- | -------- | -------- |
| 暂无参数 |

**目录认证信息**

> 继承父级

**Query**

## 检测分类

> 创建人: 0120suileyan

> 更新人: 0120suileyan

> 创建时间: 2025-09-08 15:35:01

> 更新时间: 2025-09-08 15:35:01

```text
暂无描述
```

**目录Header参数**

| 参数名   | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| -------- | ------ | -------- | -------- | -------- |
| 暂无参数 |

**目录Query参数**

| 参数名   | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| -------- | ------ | -------- | -------- | -------- |
| 暂无参数 |

**目录Body参数**

| 参数名   | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| -------- | ------ | -------- | -------- | -------- |
| 暂无参数 |

**目录认证信息**

> 继承父级

**Query**

### 获取检测分类列表

> 创建人: 0120suileyan

> 更新人: 0120suileyan

> 创建时间: 2025-09-08 15:35:01

> 更新时间: 2025-09-08 16:11:21

**获取所有检测分类**

**接口状态**

> 已完成

**接口URL**

> /detection/categories/

**请求方式**

> GET

**Content-Type**

> json

**请求Query参数**

| 参数名        | 示例值 | 参数类型 | 是否必填 | 参数描述                         |
| ------------- | ------ | -------- | -------- | -------------------------------- |
| search        | -      | string   | 否       | 搜索关键词                       |
| category_type | -      | string   | 否       | 分类类型 ('object', '物体检测'), |
        ('person', '人员检测'),
        ('vehicle', '车辆检测'),
        ('animal', '动物检测'),
        ('other', '其他类别'), |

**请求Body参数**

```javascript
暂无数据
```

**认证方式**

> 继承父级

**响应示例**

* 获取成功(200)

```javascript
{"code":200,"msg":null,"data":[{"id":3,"name":"测试创建","category_type":"object","description":"test","handling_method":"test","icon":"test","color":"test","created_at":"2025-09-08T15:38:20.021878","updated_at":"2025-09-08T15:38:20.021878"},{"id":4,"name":"测试创建","category_type":"object","description":"test","handling_method":"test","icon":"test","color":"#fff","created_at":"2025-09-08T15:38:29.010088","updated_at":"2025-09-08T15:38:29.010088"}]}
```

| 参数名               | 示例值 | 参数类型 | 参数描述   |
| -------------------- | ------ | -------- | ---------- |
| code                 | -      | integer  | 响应状态码 |
| message              | -      | string   | 响应消息   |
| data.id              | -      | integer  | 分类ID     |
| data.name            | -      | string   | 分类名称   |
| data.category_type   | -      | string   | 分类类型   |
| data.description     | -      | string   | 分类描述   |
| data.handling_method | -      | string   | 处理方法   |
| data.icon            | -      | string   | 图标       |
| data.color           | -      | string   | 颜色       |
| data.created_at      | -      | string   | 创建时间   |
| data.updated_at      | -      | string   | 更新时间   |

* 失败(404)

```javascript
暂无数据
```

**Query**

### 创建检测分类

> 创建人: 0120suileyan

> 更新人: 0120suileyan

> 创建时间: 2025-09-08 15:35:01

> 更新时间: 2025-09-08 15:38:57

**创建新的检测分类**

**接口状态**

> 已完成

**接口URL**

> /detection/categories/

**请求方式**

> POST

**Content-Type**

> json

**请求Body参数**

```javascript
{
	"name": "测试创建",
	"category_type": "object",
	"description": "test",
	"handling_method": "test",
	"icon": "test",
	"color": "#fff"
}
```

| 参数名        | 示例值 | 参数类型 | 是否必填 | 参数描述                         |
| ------------- | ------ | -------- | -------- | -------------------------------- |
| name          | -      | string   | 是       | 分类名称                         |
| category_type | -      | string   | 是       | 分类类型 ('object', '物体检测'), |
        ('person', '人员检测'),
        ('vehicle', '车辆检测'),
        ('animal', '动物检测'),
        ('other', '其他类别'), |
| description | - | string | 否 | 分类描述 |
| handling_method | - | string | 否 | 处理方法 |
| icon | - | string | 否 | 图标 |
| color | - | string | 否 | 颜色 |

**认证方式**

> 继承父级

**响应示例**

* 成功(200)

```javascript
{"code":200,"msg":"创建成功","data":{"id":4,"name":"测试创建","category_type":"object","description":"test","handling_method":"test","icon":"test","color":"#fff","created_at":"2025-09-08T15:38:29.010088","updated_at":"2025-09-08T15:38:29.010088"}}
```

* 失败(404)

```javascript
暂无数据
```

* 创建成功(201)

```javascript
{
	"code": 0,
	"message": "",
	"data": {
		"id": 0,
		"name": "",
		"category_type": "",
		"description": "",
		"handling_method": "",
		"icon": "",
		"color": "",
		"created_at": "",
		"updated_at": ""
	}
}
```

| 参数名               | 示例值 | 参数类型 | 参数描述   |
| -------------------- | ------ | -------- | ---------- |
| code                 | -      | integer  | 响应状态码 |
| message              | -      | string   | 响应消息   |
| data.id              | -      | integer  | 分类ID     |
| data.name            | -      | string   | 分类名称   |
| data.category_type   | -      | string   | 分类类型   |
| data.description     | -      | string   | 分类描述   |
| data.handling_method | -      | string   | 处理方法   |
| data.icon            | -      | string   | 图标       |
| data.color           | -      | string   | 颜色       |
| data.created_at      | -      | string   | 创建时间   |
| data.updated_at      | -      | string   | 更新时间   |
| data                 | -      | object   | 响应数据   |

**Query**

### 获取检测分类详情

> 创建人: 0120suileyan

> 更新人: 0120suileyan

> 创建时间: 2025-09-08 15:35:01

> 更新时间: 2025-09-08 15:38:52

**获取指定检测分类详情**

**接口状态**

> 已完成

**接口URL**

> /detection/categories/2/

**请求方式**

> GET

**Content-Type**

> json

**请求Body参数**

```javascript
暂无数据
```

**认证方式**

> 继承父级

**响应示例**

* 获取成功(200)

```javascript
{"code":200,"msg":null,"data":{"id":2,"name":"string","category_type":"object","description":"string","handling_method":"string","icon":"string","color":"string","created_at":"2025-09-08T15:35:30.487936","updated_at":"2025-09-08T15:35:30.487936"}}
```

| 参数名               | 示例值 | 参数类型 | 参数描述   |
| -------------------- | ------ | -------- | ---------- |
| code                 | -      | integer  | 响应状态码 |
| message              | -      | string   | 响应消息   |
| data.id              | -      | integer  | 分类ID     |
| data.name            | -      | string   | 分类名称   |
| data.category_type   | -      | string   | 分类类型   |
| data.description     | -      | string   | 分类描述   |
| data.handling_method | -      | string   | 处理方法   |
| data.icon            | -      | string   | 图标       |
| data.color           | -      | string   | 颜色       |
| data.created_at      | -      | string   | 创建时间   |
| data.updated_at      | -      | string   | 更新时间   |
| data                 | -      | object   | 响应数据   |

* 分类不存在(404)

```javascript
{
	"code": 500,
	"msg": "No DetectionCategory matches the given query.",
	"data": null
}
```

**Query**

### 更新检测分类

> 创建人: 0120suileyan

> 更新人: 0120suileyan

> 创建时间: 2025-09-08 15:35:01

> 更新时间: 2025-09-08 15:39:57

**更新检测分类信息**

**接口状态**

> 已完成

**接口URL**

> /detection/categories/2/

**请求方式**

> PUT

**Content-Type**

> json

**请求Body参数**

```javascript
{
	"name": "test1",
	"category_type": "object",
	"description": "test1",
	"handling_method": "test1",
	"icon": "test1",
	"color": "#fff"
}
```

| 参数名        | 示例值 | 参数类型 | 是否必填 | 参数描述                         |
| ------------- | ------ | -------- | -------- | -------------------------------- |
| name          | -      | string   | 是       | 分类名称                         |
| category_type | -      | string   | 是       | 分类类型 ('object', '物体检测'), |
        ('person', '人员检测'),
        ('vehicle', '车辆检测'),
        ('animal', '动物检测'),
        ('other', '其他类别'), |
| description | - | string | 否 | 分类描述 |
| handling_method | - | string | 否 | 处理方法 |
| icon | - | string | 否 | 图标 |
| color | - | string | 否 | 颜色 |

**认证方式**

> 继承父级

**响应示例**

* 更新成功(200)

```javascript
{"code":200,"msg":"更新成功","data":{"id":2,"name":"test1","category_type":"object","description":"test1","handling_method":"test1","icon":"test1","color":"#fff","created_at":"2025-09-08T15:35:30.487936","updated_at":"2025-09-08T15:39:34.387427"}}
```

* 失败(404)

```javascript
暂无数据
```

**Query**

### 删除检测分类

> 创建人: 0120suileyan

> 更新人: 0120suileyan

> 创建时间: 2025-09-08 15:35:01

> 更新时间: 2025-09-08 15:40:00

**删除检测分类**

**接口状态**

> 已完成

**接口URL**

> /detection/categories/2/

**请求方式**

> DELETE

**Content-Type**

> json

**请求Body参数**

```javascript
暂无数据
```

**认证方式**

> 继承父级

**响应示例**

* 成功(200)

```javascript
{"code":200,"msg":"删除成功","data":null}
```

* 失败(404)

```javascript
暂无数据
```

* 删除成功(204)

```javascript
暂无数据
```

**Query**

## 检测物品

> 创建人: 0120suileyan

> 更新人: 0120suileyan

> 创建时间: 2025-09-08 15:35:01

> 更新时间: 2025-09-08 15:35:01

```text
暂无描述
```

**目录Header参数**

| 参数名   | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| -------- | ------ | -------- | -------- | -------- |
| 暂无参数 |

**目录Query参数**

| 参数名   | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| -------- | ------ | -------- | -------- | -------- |
| 暂无参数 |

**目录Body参数**

| 参数名   | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| -------- | ------ | -------- | -------- | -------- |
| 暂无参数 |

**目录认证信息**

> 继承父级

**Query**

### 获取检测物品列表

> 创建人: 0120suileyan

> 更新人: 0120suileyan

> 创建时间: 2025-09-08 15:35:01

> 更新时间: 2025-09-08 15:53:11

**获取所有检测物品**

**接口状态**

> 已完成

**接口URL**

> /detection/items/?category=3&search=测试

**请求方式**

> GET

**Content-Type**

> json

**请求Query参数**

| 参数名   | 示例值 | 参数类型 | 是否必填 | 参数描述   |
| -------- | ------ | -------- | -------- | ---------- |
| category | 3      | integer  | 否       | 按分类筛选 |
| search   | 测试   | string   | 否       | 搜索关键词 |

**请求Body参数**

```javascript
暂无数据
```

**认证方式**

> 继承父级

**响应示例**

* 获取成功(200)

```javascript
{"code":200,"msg":null,"data":[{"id":1,"category_name":"测试创建","category_type":"object","name":"测试","description":"测试","detection_tips":"测试","image":"/detection_items/acfc26a0f2454438bd15642d5894a450.jpeg","created_at":"2025-09-08T15:42:17.088525","updated_at":"2025-09-08T15:42:17.088525","category":3},{"id":2,"category_name":"测试创建","category_type":"object","name":"测试","description":"测试","detection_tips":"测试","image":"/detection_items/acfc26a0f2454438bd15642d5894a450_bIGN28x.jpeg","created_at":"2025-09-08T15:44:49.715145","updated_at":"2025-09-08T15:44:49.715145","category":3},{"id":3,"category_name":"测试创建","category_type":"object","name":"测试","description":"测试","detection_tips":"测试","image":"/detection_items/b3f45f2b-aa5f-476b-83a2-069be3506a68-130.png","created_at":"2025-09-08T15:46:42.110863","updated_at":"2025-09-08T15:46:42.110863","category":3}]}
```

| 参数名              | 示例值 | 参数类型 | 参数描述   |
| ------------------- | ------ | -------- | ---------- |
| code                | -      | integer  | 响应状态码 |
| message             | -      | string   | 响应消息   |
| data.id             | -      | integer  | 物品ID     |
| data.name           | -      | string   | 物品名称   |
| data.category       | -      | integer  | 所属分类ID |
| data.category_name  | -      | string   | 分类名称   |
| data.category_type  | -      | string   | 分类类型   |
| data.description    | -      | string   | 物品描述   |
| data.detection_tips | -      | string   | 检测提示   |
| data.image          | -      | string   | 物品图片   |
| data.created_at     | -      | string   | 创建时间   |
| data.updated_at     | -      | string   | 更新时间   |

* 失败(404)

```javascript
暂无数据
```

**Query**

### 创建检测物品

> 创建人: 0120suileyan

> 更新人: 0120suileyan

> 创建时间: 2025-09-08 15:35:01

> 更新时间: 2025-09-08 15:47:08

**创建新的检测物品**

**接口状态**

> 已完成

**接口URL**

> /detection/items/

**请求方式**

> POST

**Content-Type**

> form-data

**请求Body参数**

| 参数名         | 示例值                                                                      | 参数类型 | 是否必填 | 参数描述   |
| -------------- | --------------------------------------------------------------------------- | -------- | -------- | ---------- |
| name           | 测试                                                                        | string   | 否       | 物品名称   |
| category       | 3                                                                           | integer  | 否       | 所属分类ID |
| description    | 测试                                                                        | string   | 否       | 物品描述   |
| detection_tips | 测试                                                                        | string   | 否       | 检测提示   |
| image          | C:\Users\Administrator\Desktop\b3f45f2b-aa5f-476b-83a2-069be3506a68-130.png | file     | 否       | 物品图片   |

**认证方式**

> 继承父级

**响应示例**

* 成功(200)

```javascript
{"code":200,"msg":"创建成功","data":{"id":3,"category_name":"测试创建","category_type":"object","name":"测试","description":"测试","detection_tips":"测试","image":"/detection_items/b3f45f2b-aa5f-476b-83a2-069be3506a68-130.png","created_at":"2025-09-08T15:46:42.110863","updated_at":"2025-09-08T15:46:42.110863","category":3}}
```

* 失败(404)

```javascript
暂无数据
```

* 创建成功(201)

```javascript
暂无数据
```

**Query**

## 检测记录

> 创建人: 0120suileyan

> 更新人: 0120suileyan

> 创建时间: 2025-09-08 15:35:01

> 更新时间: 2025-09-08 15:35:01

```text
暂无描述
```

**目录Header参数**

| 参数名   | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| -------- | ------ | -------- | -------- | -------- |
| 暂无参数 |

**目录Query参数**

| 参数名   | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| -------- | ------ | -------- | -------- | -------- |
| 暂无参数 |

**目录Body参数**

| 参数名   | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| -------- | ------ | -------- | -------- | -------- |
| 暂无参数 |

**目录认证信息**

> 继承父级

**Query**

### 获取检测记录列表

> 创建人: 0120suileyan

> 更新人: 0120suileyan

> 创建时间: 2025-09-08 15:35:01

> 更新时间: 2025-09-08 16:02:43

**获取检测记录列表**

**接口状态**

> 已完成

**接口URL**

> /detection/records/?detection_type=object

**请求方式**

> GET

**Content-Type**

> json

**请求Query参数**

| 参数名         | 示例值 | 参数类型 | 是否必填 | 参数描述       |
| -------------- | ------ | -------- | -------- | -------------- |
| detection_type | object | string   | 否       | 按检测类型筛选 |
| start_date     | -      | string   | 否       | 开始日期       |
| end_date       | -      | string   | 否       | 结束日期       |

**请求Body参数**

```javascript
暂无数据
```

**认证方式**

> 继承父级

**响应示例**

* 获取成功(200)

```javascript
{"code":200,"msg":null,"data":[{"id":9,"user_name":"admin1","detection_type":"image","original_file":"/uploads/images/detection_6ea00b4c71a44a708fc31a4d1bbdc31c.png","result_image":"/detection_results/result_3a1b7712cea446f7b62c87ae57f77cf6.png","confidence":0.9635105729103088,"processing_time":0.038266658782958984,"is_correct":null,"user_feedback":"","detection_data":{"success":true,"detections":[{"id":0,"class_id":39,"class_name":"taociqimin","confidence":0.9635105729103088,"bbox":{"x1":1.4953370094299316,"y1":0.0,"x2":184.0,"y2":183.666259765625}}],"processing_time":0.038266658782958984,"image_size":[184,184],"model_info":{"device":"cuda","confidence_threshold":0.5,"iou_threshold":0.45}},"created_at":"2025-09-08T16:00:49.325263","user":7,"detected_category":null,"detected_item":null},{"id":8,"user_name":"admin1","detection_type":"image","original_file":"/detections/original/acfc26a0f2454438bd15642d5894a450_UvScz4p.jpeg","result_image":null,"confidence":0.0,"processing_time":0.0,"is_correct":null,"user_feedback":"123","detection_data":{},"created_at":"2025-09-08T16:00:47.818726","user":7,"detected_category":null,"detected_item":null},{"id":7,"user_name":"admin1","detection_type":"image","original_file":"/detections/original/acfc26a0f2454438bd15642d5894a450_fwDxtMT.jpeg","result_image":null,"confidence":0.0,"processing_time":0.0,"is_correct":null,"user_feedback":"123","detection_data":{},"created_at":"2025-09-08T16:00:18.379181","user":7,"detected_category":null,"detected_item":null},{"id":6,"user_name":"admin1","detection_type":"image","original_file":"/uploads/images/detection_ed7c3fef4c324fc2b5dffe8630a22d5a.png","result_image":"/detection_results/result_472a171edeac45bcad570cf5c0fe27df.png","confidence":0.9635105729103088,"processing_time":1.1233558654785156,"is_correct":null,"user_feedback":"","detection_data":{"success":true,"detections":[{"id":0,"class_id":39,"class_name":"taociqimin","confidence":0.9635105729103088,"bbox":{"x1":1.4953370094299316,"y1":0.0,"x2":184.0,"y2":183.666259765625}}],"processing_time":1.1233558654785156,"image_size":[184,184],"model_info":{"device":"cuda","confidence_threshold":0.5,"iou_threshold":0.45}},"created_at":"2025-09-08T15:59:27.653111","user":7,"detected_category":null,"detected_item":null},{"id":5,"detection_type":"image","original_file":"/detections/original/acfc26a0f2454438bd15642d5894a450_0m7nFxF.jpeg","result_image":null,"confidence":0.0,"processing_time":0.0,"is_correct":null,"user_feedback":"123","detection_data":{},"created_at":"2025-09-08T15:55:40.934577","user":null,"detected_category":null,"detected_item":null},{"id":4,"detection_type":"image","original_file":"/detections/original/acfc26a0f2454438bd15642d5894a450_OPIoEyd.jpeg","result_image":null,"confidence":0.0,"processing_time":0.0,"is_correct":null,"user_feedback":"123","detection_data":{},"created_at":"2025-09-08T15:54:48.837299","user":null,"detected_category":null,"detected_item":null},{"id":3,"detection_type":"image","original_file":"/detections/original/acfc26a0f2454438bd15642d5894a450_PDrdnsj.jpeg","result_image":null,"confidence":0.0,"processing_time":0.0,"is_correct":null,"user_feedback":"123","detection_data":{},"created_at":"2025-09-08T15:54:34.019263","user":null,"detected_category":null,"detected_item":null},{"id":2,"detection_type":"image","original_file":"/detections/original/acfc26a0f2454438bd15642d5894a450_7pytL5i.jpeg","result_image":null,"confidence":0.0,"processing_time":0.0,"is_correct":null,"user_feedback":"123","detection_data":{},"created_at":"2025-09-08T15:53:01.458813","user":null,"detected_category":null,"detected_item":null},{"id":1,"detection_type":"image","original_file":"/detections/original/acfc26a0f2454438bd15642d5894a450.jpeg","result_image":null,"confidence":0.0,"processing_time":0.0,"is_correct":null,"user_feedback":"","detection_data":{},"created_at":"2025-09-08T15:50:51.620026","user":null,"detected_category":null,"detected_item":null}]}
```

| 参数名                 | 示例值 | 参数类型 | 参数描述     |
| ---------------------- | ------ | -------- | ------------ |
| code                   | -      | integer  | 响应状态码   |
| message                | -      | string   | 响应消息     |
| data.id                | -      | integer  | 记录ID       |
| data.user              | -      | integer  | 用户ID       |
| data.user_name         | -      | string   | 用户名       |
| data.detection_type    | -      | string   | 检测类型     |
| data.original_file     | -      | string   | 原始文件     |
| data.result_image      | -      | string   | 结果图片     |
| data.detected_category | -      | integer  | 检测分类ID   |
| data.category_name     | -      | string   | 分类名称     |
| data.detected_item     | -      | integer  | 检测物品ID   |
| data.item_name         | -      | string   | 物品名称     |
| data.confidence        | -      | number   | 置信度       |
| data.processing_time   | -      | number   | 处理时间(秒) |
| data.is_correct        | -      | boolean  | 是否正确     |
| data.user_feedback     | -      | string   | 用户反馈     |
| data.detection_data    | -      | object   | 检测详细数据 |
| data.created_at        | -      | string   | 检测时间     |

* 失败(404)

```javascript
暂无数据
```

**Query**

### 创建检测记录

> 创建人: 0120suileyan

> 更新人: 0120suileyan

> 创建时间: 2025-09-08 15:35:01

> 更新时间: 2025-09-08 16:04:20

**创建新的检测记录**

**接口状态**

> 已完成

**接口URL**

> /detection/records/

**请求方式**

> POST

**Content-Type**

> form-data

**请求Body参数**

| 参数名            | 示例值                                                                      | 参数类型 | 是否必填 | 参数描述                     |
| ----------------- | --------------------------------------------------------------------------- | -------- | -------- | ---------------------------- |
| detection_type    | image                                                                       | string   | 否       | 检测类型  image,video,camera |
| original_file     | C:\Users\Administrator\Desktop\b3f45f2b-aa5f-476b-83a2-069be3506a68-130.png | file     | 否       | 原始文件                     |
| detected_category | 3                                                                           | integer  | 否       | 检测分类ID                   |
| detected_item     | 1                                                                           | integer  | 否       | 检测物品ID                   |
| confidence        | 0.6                                                                         | number   | 否       | 置信度                       |
| user_feedback     | 测试                                                                        | string   | 否       | 用户反馈                     |

**认证方式**

> 继承父级

**响应示例**

* 成功(200)

```javascript
{"code":200,"msg":"检测记录创建成功","data":{"id":10,"user_name":"admin1","category_name":"测试创建","item_name":"测试","detection_type":"image","original_file":"/detections/original/b3f45f2b-aa5f-476b-83a2-069be3506a68-130.png","result_image":null,"confidence":0.6,"processing_time":0.0,"is_correct":null,"user_feedback":"测试","detection_data":{},"created_at":"2025-09-08T16:04:13.303237","user":7,"detected_category":3,"detected_item":1}}
```

* 失败(404)

```javascript
暂无数据
```

* 创建成功(201)

```javascript
暂无数据
```

**Query**

### 删除检测记录

**接口URL**

> /detection/records/{id}/

**请求方式**

> delete

**Content-Type**

> json

| 参数名 | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| ------ | ------ | -------- | -------- | -------- |
| id     | 1      | string   | 是       | id       |

**响应示例**

```javascript
{
	"code": 200,
	"msg": "检测记录删除成功",
	"data": null
}
```

## 知识文章

> 创建人: 0120suileyan

> 更新人: 0120suileyan

> 创建时间: 2025-09-08 15:35:01

> 更新时间: 2025-09-08 15:35:01

```text
暂无描述
```

**目录Header参数**

| 参数名   | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| -------- | ------ | -------- | -------- | -------- |
| 暂无参数 |

**目录Query参数**

| 参数名   | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| -------- | ------ | -------- | -------- | -------- |
| 暂无参数 |

**目录Body参数**

| 参数名   | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| -------- | ------ | -------- | -------- | -------- |
| 暂无参数 |

**目录认证信息**

> 继承父级

**Query**

### 获取知识文章列表

> 创建人: 0120suileyan

> 更新人: 0120suileyan

> 创建时间: 2025-09-08 15:35:01

> 更新时间: 2025-09-08 16:12:59

**获取知识文章列表**

**接口状态**

> 已完成

**接口URL**

> /detection/articles/

**请求方式**

> GET

**Content-Type**

> json

**请求Query参数**

| 参数名       | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| ------------ | ------ | -------- | -------- | -------- |
| article_type | -      | string   | 否       | 文章类型 |
| is_published | -      | boolean  | 否       | 是否发布 |

**请求Body参数**

```javascript
暂无数据
```

**认证方式**

> 继承父级

**响应示例**

* 获取成功(200)

```javascript
{"code":200,"msg":null,"data":[{"id":1,"title":"ceshi","article_type":"ceshi","content":"ceshi","summary":"ceshi","cover_image":"/ceshi","is_published":true,"view_count":124,"sort_order":0,"created_at":"2025-09-08T16:12:42","updated_at":"2025-09-08T16:12:48"}]}
```

| 参数名            | 示例值 | 参数类型 | 参数描述   |
| ----------------- | ------ | -------- | ---------- |
| code              | -      | integer  | 响应状态码 |
| message           | -      | string   | 响应消息   |
| data.id           | -      | integer  | 文章ID     |
| data.title        | -      | string   | 标题       |
| data.article_type | -      | string   | 文章类型   |
| data.content      | -      | string   | 内容       |
| data.summary      | -      | string   | 摘要       |
| data.cover_image  | -      | string   | 封面图片   |
| data.is_published | -      | boolean  | 是否发布   |
| data.view_count   | -      | integer  | 浏览次数   |
| data.sort_order   | -      | integer  | 排序       |
| data.created_at   | -      | string   | 创建时间   |
| data.updated_at   | -      | string   | 更新时间   |

* 失败(404)

```javascript
暂无数据
```

**Query**

### 获取知识文章详情

> 创建人: 0120suileyan

> 更新人: 0120suileyan

> 创建时间: 2025-09-08 15:35:01

> 更新时间: 2025-09-08 16:14:05

**获取知识文章详情**

**接口状态**

> 已完成

**接口URL**

> /detection/articles/1/

**请求方式**

> GET

**Content-Type**

> json

**请求Body参数**

```javascript
暂无数据
```

**认证方式**

> 继承父级

**响应示例**

* 获取成功(200)

```javascript
{"code":200,"msg":null,"data":{"id":1,"title":"ceshi","article_type":"ceshi","content":"ceshi","summary":"ceshi","cover_image":"/ceshi","is_published":true,"view_count":128,"sort_order":0,"created_at":"2025-09-08T16:12:42","updated_at":"2025-09-08T16:12:48"}}
```

| 参数名            | 示例值 | 参数类型 | 参数描述   |
| ----------------- | ------ | -------- | ---------- |
| code              | -      | integer  | 响应状态码 |
| message           | -      | string   | 响应消息   |
| data.id           | -      | integer  | 文章ID     |
| data.title        | -      | string   | 标题       |
| data.article_type | -      | string   | 文章类型   |
| data.content      | -      | string   | 内容       |
| data.summary      | -      | string   | 摘要       |
| data.cover_image  | -      | string   | 封面图片   |
| data.is_published | -      | boolean  | 是否发布   |
| data.view_count   | -      | integer  | 浏览次数   |
| data.sort_order   | -      | integer  | 排序       |
| data.created_at   | -      | string   | 创建时间   |
| data.updated_at   | -      | string   | 更新时间   |
| data              | -      | object   | 响应数据   |

* 失败(404)

```javascript
暂无数据
```

**Query**

## 统计

> 创建人: 0120suileyan

> 更新人: 0120suileyan

> 创建时间: 2025-09-08 15:35:01

> 更新时间: 2025-09-08 15:35:01

```text
暂无描述
```

**目录Header参数**

| 参数名   | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| -------- | ------ | -------- | -------- | -------- |
| 暂无参数 |

**目录Query参数**

| 参数名   | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| -------- | ------ | -------- | -------- | -------- |
| 暂无参数 |

**目录Body参数**

| 参数名   | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| -------- | ------ | -------- | -------- | -------- |
| 暂无参数 |

**目录认证信息**

> 继承父级

**Query**

### 获取统计概览

> 创建人: 0120suileyan

> 更新人: 0120suileyan

> 创建时间: 2025-09-08 15:35:01

> 更新时间: 2025-09-08 16:11:40

**获取系统统计概览**

**接口状态**

> 已完成

**接口URL**

> /detection/statistics/overview/

**请求方式**

> GET

**Content-Type**

> json

**请求Body参数**

```javascript
暂无数据
```

**认证方式**

> 继承父级

**响应示例**

* 获取成功(200)

```javascript
{"code":200,"msg":null,"data":{"total_detections":10,"total_users":0,"accuracy_rate":0.0,"category_distribution":[{"detected_category__name":null,"count":9},{"detected_category__name":"测试创建","count":1}]}}
```

| 参数名                | 示例值 | 参数类型 | 参数描述     |
| --------------------- | ------ | -------- | ------------ |
| code                  | -      | integer  | 响应状态码   |
| message               | -      | string   | 响应消息     |
| data.total_detections | -      | integer  | 总检测次数   |
| data.total_users      | -      | integer  | 总用户数     |
| data.total_categories | -      | integer  | 总分类数     |
| data.total_items      | -      | integer  | 总物品数     |
| data.today_detections | -      | integer  | 今日检测次数 |
| data.accuracy_rate    | -      | number   | 准确率       |
| data                  | -      | object   | 响应数据     |

* 失败(404)

```javascript
暂无数据
```

**Query**

## YOLO检测

> 创建人: 0120suileyan

> 更新人: 0120suileyan

> 创建时间: 2025-09-08 15:35:01

> 更新时间: 2025-09-08 15:35:01

```text
暂无描述
```

**目录Header参数**

| 参数名   | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| -------- | ------ | -------- | -------- | -------- |
| 暂无参数 |

**目录Query参数**

| 参数名   | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| -------- | ------ | -------- | -------- | -------- |
| 暂无参数 |

**目录Body参数**

| 参数名   | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| -------- | ------ | -------- | -------- | -------- |
| 暂无参数 |

**目录认证信息**

> 继承父级

**Query**

### 图片检测

> 创建人: 0120suileyan

> 更新人: 0120suileyan

> 创建时间: 2025-09-08 15:35:01

> 更新时间: 2025-09-08 16:10:37

**上传图片进行检测**

**接口状态**

> 已完成

**接口URL**

> /yolo/detect/image/

**请求方式**

> POST

**Content-Type**

> form-data

**请求Body参数**

| 参数名               | 示例值                                                                      | 参数类型 | 是否必填 | 参数描述     |
| -------------------- | --------------------------------------------------------------------------- | -------- | -------- | ------------ |
| image                | C:\Users\Administrator\Desktop\b3f45f2b-aa5f-476b-83a2-069be3506a68-130.png | file     | 否       | 图片文件     |
| model_id             | 1                                                                           | integer  | 否       | 使用的模型ID |
| confidence_threshold | 0.25                                                                        | number   | 否       | 置信度阈值   |

**认证方式**

> 继承父级

**响应示例**

* 检测成功(200)

```javascript
{"code":200,"msg":null,"data":{"success":true,"record_id":9,"detections":[{"id":0,"class_id":39,"class_name":"taociqimin","confidence":0.9635105729103088,"bbox":{"x1":1.4953370094299316,"y1":0.0,"x2":184.0,"y2":183.666259765625}}],"processing_time":0.038266658782958984,"original_image":"/media/uploads/images/detection_6ea00b4c71a44a708fc31a4d1bbdc31c.png","result_image":"/media/detection_results/result_3a1b7712cea446f7b62c87ae57f77cf6.png","detected_category":null}}
```

| 参数名                     | 示例值 | 参数类型 | 参数描述   |
| -------------------------- | ------ | -------- | ---------- |
| code                       | -      | integer  | 响应状态码 |
| message                    | -      | string   | 响应消息   |
| data.detections.class_name | -      | string   | 检测类别   |
| data.detections.confidence | -      | number   | 置信度     |
| data.detections.bbox.0     | -      | array    | 边界框坐标 |
| data.result_image          | -      | string   | 结果图片   |
| data.processing_time       | -      | number   | 处理时间   |
| data                       | -      | object   | 响应数据   |

* 失败(404)

```javascript
暂无数据
```

**Query**

### 视频检测

> 创建人: 0120suileyan

> 更新人: 0120suileyan

> 创建时间: 2025-09-08 15:35:01

> 更新时间: 2025-09-08 16:20:53

**上传视频进行检测**

**接口状态**

> 已完成

**接口URL**

> /yolo/detect/video/

**请求方式**

> POST

**Content-Type**

> form-data

**请求Body参数**

| 参数名   | 示例值                                         | 参数类型 | 是否必填 | 参数描述     |
| -------- | ---------------------------------------------- | -------- | -------- | ------------ |
| video    | C:\Users\Administrator\Videos\肿瘤分割系统.mp4 | file     | 否       | 视频文件     |
| model_id | 1                                              | integer  | 否       | 使用的模型ID |

**认证方式**

> 继承父级

**响应示例**

* 检测成功(200)

```javascript
{"code":200,"msg":null,"data":{"success":true,"record_id":11,"frame_detections":[{"frame_index":0,"timestamp":0.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7071709632873535,"bbox":{"x1":1.0960693359375,"y1":0.0,"x2":1920.0,"y2":866.7544555664062}}]},{"frame_index":5,"timestamp":0.08333333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6818527579307556,"bbox":{"x1":1.10870361328125,"y1":0.0,"x2":1920.0,"y2":877.9692993164062}}]},{"frame_index":10,"timestamp":0.16666666666666666,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7058602571487427,"bbox":{"x1":1.0762939453125,"y1":0.0,"x2":1920.0,"y2":868.5108032226562}}]},{"frame_index":15,"timestamp":0.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7084619998931885,"bbox":{"x1":1.00653076171875,"y1":0.0,"x2":1920.0,"y2":872.5006713867188}}]},{"frame_index":20,"timestamp":0.3333333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7160288095474243,"bbox":{"x1":1.06109619140625,"y1":0.0,"x2":1920.0,"y2":876.81591796875}}]},{"frame_index":25,"timestamp":0.4166666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7131839394569397,"bbox":{"x1":1.02777099609375,"y1":0.0,"x2":1920.0,"y2":880.3903198242188}}]},{"frame_index":30,"timestamp":0.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7141256332397461,"bbox":{"x1":1.07757568359375,"y1":0.0,"x2":1920.0,"y2":880.0438232421875}}]},{"frame_index":35,"timestamp":0.5833333333333334,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7065480947494507,"bbox":{"x1":0.98895263671875,"y1":0.0,"x2":1920.0,"y2":880.4884643554688}}]},{"frame_index":40,"timestamp":0.6666666666666666,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7114406824111938,"bbox":{"x1":1.06622314453125,"y1":0.0,"x2":1920.0,"y2":879.9407958984375}}]},{"frame_index":45,"timestamp":0.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7048827409744263,"bbox":{"x1":0.99591064453125,"y1":0.0,"x2":1920.0,"y2":881.4149780273438}}]},{"frame_index":50,"timestamp":0.8333333333333334,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7347487807273865,"bbox":{"x1":0.5709228515625,"y1":0.0,"x2":1920.0,"y2":859.2490234375}}]},{"frame_index":55,"timestamp":0.9166666666666666,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6851548552513123,"bbox":{"x1":0.65386962890625,"y1":0.0,"x2":1920.0,"y2":891.5859375}}]},{"frame_index":60,"timestamp":1.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6963673830032349,"bbox":{"x1":0.88311767578125,"y1":0.0,"x2":1920.0,"y2":873.9343872070312}}]},{"frame_index":65,"timestamp":1.0833333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7061172723770142,"bbox":{"x1":0.539794921875,"y1":0.0,"x2":1920.0,"y2":883.4968872070312}}]},{"frame_index":70,"timestamp":1.1666666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7289363741874695,"bbox":{"x1":0.6185302734375,"y1":0.0,"x2":1920.0,"y2":887.815673828125}}]},{"frame_index":75,"timestamp":1.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7310803532600403,"bbox":{"x1":0.61761474609375,"y1":0.0,"x2":1920.0,"y2":890.9313354492188}}]},{"frame_index":80,"timestamp":1.3333333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7273565530776978,"bbox":{"x1":0.9942626953125,"y1":0.0,"x2":1920.0,"y2":893.0018920898438}}]},{"frame_index":85,"timestamp":1.4166666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7064405083656311,"bbox":{"x1":0.92889404296875,"y1":0.0,"x2":1920.0,"y2":890.6339111328125}}]},{"frame_index":90,"timestamp":1.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7057898044586182,"bbox":{"x1":0.98529052734375,"y1":0.0,"x2":1920.0,"y2":884.8789672851562}}]},{"frame_index":95,"timestamp":1.5833333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6739155054092407,"bbox":{"x1":0.8272705078125,"y1":0.0,"x2":1920.0,"y2":871.1995849609375}}]},{"frame_index":100,"timestamp":1.6666666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6480042338371277,"bbox":{"x1":0.5511474609375,"y1":0.0,"x2":1920.0,"y2":870.0963134765625}}]},{"frame_index":105,"timestamp":1.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.621548056602478,"bbox":{"x1":0.5233154296875,"y1":0.0,"x2":1920.0,"y2":865.6686401367188}}]},{"frame_index":110,"timestamp":1.8333333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6240635514259338,"bbox":{"x1":0.59381103515625,"y1":0.0,"x2":1920.0,"y2":862.9290161132812}}]},{"frame_index":115,"timestamp":1.9166666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6200147271156311,"bbox":{"x1":0.5343017578125,"y1":0.0,"x2":1920.0,"y2":864.2579956054688}}]},{"frame_index":120,"timestamp":2.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6759016513824463,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":961.4986572265625}}]},{"frame_index":175,"timestamp":2.9166666666666665,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.841916024684906,"bbox":{"x1":17.16064453125,"y1":0.0,"x2":1904.808837890625,"y2":749.8262329101562}}]},{"frame_index":180,"timestamp":3.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.850111186504364,"bbox":{"x1":120.28857421875,"y1":0.0,"x2":1912.23193359375,"y2":749.9151611328125}}]},{"frame_index":185,"timestamp":3.0833333333333335,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8560304641723633,"bbox":{"x1":126.195556640625,"y1":0.0,"x2":1912.57177734375,"y2":749.9238891601562}}]},{"frame_index":190,"timestamp":3.1666666666666665,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8484154939651489,"bbox":{"x1":119.0269775390625,"y1":0.0,"x2":1912.484619140625,"y2":750.4138793945312}}]},{"frame_index":195,"timestamp":3.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8530492186546326,"bbox":{"x1":121.01788330078125,"y1":0.0,"x2":1912.72412109375,"y2":749.949951171875}}]},{"frame_index":200,"timestamp":3.3333333333333335,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8508296608924866,"bbox":{"x1":121.26324462890625,"y1":0.0,"x2":1912.522216796875,"y2":749.9727172851562}}]},{"frame_index":205,"timestamp":3.4166666666666665,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8497979640960693,"bbox":{"x1":121.9647216796875,"y1":0.0,"x2":1912.5787353515625,"y2":749.9478759765625}}]},{"frame_index":210,"timestamp":3.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8490079641342163,"bbox":{"x1":121.3033447265625,"y1":0.0,"x2":1912.5435791015625,"y2":749.957763671875}}]},{"frame_index":215,"timestamp":3.5833333333333335,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8497962355613708,"bbox":{"x1":122.23095703125,"y1":0.0,"x2":1912.573974609375,"y2":749.9500732421875}}]},{"frame_index":220,"timestamp":3.6666666666666665,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8495894074440002,"bbox":{"x1":120.9495849609375,"y1":0.0,"x2":1912.50146484375,"y2":749.9596557617188}}]},{"frame_index":225,"timestamp":3.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8493931293487549,"bbox":{"x1":122.1668701171875,"y1":0.0,"x2":1912.591552734375,"y2":749.9512329101562}}]},{"frame_index":230,"timestamp":3.8333333333333335,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.849625825881958,"bbox":{"x1":121.3729248046875,"y1":0.0,"x2":1912.4827880859375,"y2":749.9590454101562}}]},{"frame_index":235,"timestamp":3.9166666666666665,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8496103882789612,"bbox":{"x1":122.21612548828125,"y1":0.0,"x2":1912.569580078125,"y2":749.951904296875}}]},{"frame_index":240,"timestamp":4.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8488419651985168,"bbox":{"x1":121.18798828125,"y1":0.0,"x2":1912.5355224609375,"y2":749.958740234375}}]},{"frame_index":245,"timestamp":4.083333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8498333096504211,"bbox":{"x1":122.183349609375,"y1":0.0,"x2":1912.57421875,"y2":749.9520874023438}}]},{"frame_index":250,"timestamp":4.166666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.807507336139679,"bbox":{"x1":154.5809326171875,"y1":0.0,"x2":1911.1029052734375,"y2":749.0548095703125}}]},{"frame_index":255,"timestamp":4.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8142285943031311,"bbox":{"x1":143.1383056640625,"y1":0.0,"x2":1912.440673828125,"y2":750.1302490234375}}]},{"frame_index":260,"timestamp":4.333333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8137915730476379,"bbox":{"x1":150.6328125,"y1":0.0,"x2":1912.367431640625,"y2":750.1119995117188}}]},{"frame_index":265,"timestamp":4.416666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8116325736045837,"bbox":{"x1":147.720703125,"y1":0.0,"x2":1912.326904296875,"y2":750.0800170898438}}]},{"frame_index":270,"timestamp":4.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8100824356079102,"bbox":{"x1":152.74237060546875,"y1":0.0,"x2":1912.27294921875,"y2":750.0646362304688}}]},{"frame_index":275,"timestamp":4.583333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8138782978057861,"bbox":{"x1":150.90216064453125,"y1":0.0,"x2":1912.118896484375,"y2":750.0654296875}}]},{"frame_index":280,"timestamp":4.666666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8131856918334961,"bbox":{"x1":150.72637939453125,"y1":0.0,"x2":1912.344482421875,"y2":750.0771484375}}]},{"frame_index":285,"timestamp":4.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8138303756713867,"bbox":{"x1":149.83575439453125,"y1":0.0,"x2":1912.234375,"y2":750.04638671875}}]},{"frame_index":290,"timestamp":4.833333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8117854595184326,"bbox":{"x1":150.3629150390625,"y1":0.0,"x2":1912.2835693359375,"y2":750.0467529296875}}]},{"frame_index":295,"timestamp":4.916666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8134888410568237,"bbox":{"x1":148.82244873046875,"y1":0.0,"x2":1912.2607421875,"y2":750.0569458007812}}]},{"frame_index":300,"timestamp":5.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8118507862091064,"bbox":{"x1":149.97894287109375,"y1":0.0,"x2":1912.26904296875,"y2":750.0438842773438}}]},{"frame_index":305,"timestamp":5.083333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8132055997848511,"bbox":{"x1":149.3463134765625,"y1":0.0,"x2":1912.2440185546875,"y2":750.045654296875}}]},{"frame_index":310,"timestamp":5.166666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8117409944534302,"bbox":{"x1":149.94891357421875,"y1":0.0,"x2":1912.288330078125,"y2":750.0497436523438}}]},{"frame_index":315,"timestamp":5.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8134037852287292,"bbox":{"x1":149.02130126953125,"y1":0.0,"x2":1912.2593994140625,"y2":750.05615234375}}]},{"frame_index":320,"timestamp":5.333333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8117821216583252,"bbox":{"x1":149.8963623046875,"y1":0.0,"x2":1912.280517578125,"y2":750.035400390625}}]},{"frame_index":325,"timestamp":5.416666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8131605982780457,"bbox":{"x1":149.537109375,"y1":0.0,"x2":1912.2392578125,"y2":750.0535888671875}}]},{"frame_index":330,"timestamp":5.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.811744213104248,"bbox":{"x1":150.0985107421875,"y1":0.0,"x2":1912.2930908203125,"y2":750.0430297851562}}]},{"frame_index":335,"timestamp":5.583333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8135476112365723,"bbox":{"x1":149.08062744140625,"y1":0.0,"x2":1912.2520751953125,"y2":750.0547485351562}}]},{"frame_index":340,"timestamp":5.666666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8117302656173706,"bbox":{"x1":150.12744140625,"y1":0.0,"x2":1912.2572021484375,"y2":750.04736328125}}]},{"frame_index":345,"timestamp":5.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8134121298789978,"bbox":{"x1":149.3492431640625,"y1":0.0,"x2":1912.2498779296875,"y2":750.0525512695312}}]},{"frame_index":350,"timestamp":5.833333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8117992877960205,"bbox":{"x1":150.1329345703125,"y1":0.0,"x2":1912.27294921875,"y2":750.0428466796875}}]},{"frame_index":355,"timestamp":5.916666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.813420295715332,"bbox":{"x1":149.1448974609375,"y1":0.0,"x2":1912.2528076171875,"y2":750.0545654296875}}]},{"frame_index":360,"timestamp":6.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8118431568145752,"bbox":{"x1":150.05767822265625,"y1":0.0,"x2":1912.284423828125,"y2":750.0431518554688}}]},{"frame_index":365,"timestamp":6.083333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8132702708244324,"bbox":{"x1":149.13189697265625,"y1":0.0,"x2":1912.253173828125,"y2":750.0517578125}}]},{"frame_index":370,"timestamp":6.166666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8117693066596985,"bbox":{"x1":150.06170654296875,"y1":0.0,"x2":1912.2967529296875,"y2":750.0404663085938}}]},{"frame_index":375,"timestamp":6.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8134549856185913,"bbox":{"x1":149.1104736328125,"y1":0.0,"x2":1912.2696533203125,"y2":750.054931640625}}]},{"frame_index":380,"timestamp":6.333333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8118590116500854,"bbox":{"x1":150.1072998046875,"y1":0.0,"x2":1912.2652587890625,"y2":750.0452880859375}}]},{"frame_index":385,"timestamp":6.416666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8133059144020081,"bbox":{"x1":149.1796875,"y1":0.0,"x2":1912.2432861328125,"y2":750.0542602539062}}]},{"frame_index":390,"timestamp":6.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8116956949234009,"bbox":{"x1":150.0611572265625,"y1":0.0,"x2":1912.2744140625,"y2":750.0464477539062}}]},{"frame_index":395,"timestamp":6.583333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.813341498374939,"bbox":{"x1":149.190673828125,"y1":0.0,"x2":1912.2509765625,"y2":750.0485229492188}}]},{"frame_index":400,"timestamp":6.666666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8116909265518188,"bbox":{"x1":149.8450927734375,"y1":0.0,"x2":1912.2769775390625,"y2":750.0426025390625}}]},{"frame_index":405,"timestamp":6.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8131818771362305,"bbox":{"x1":149.37103271484375,"y1":0.0,"x2":1912.2454833984375,"y2":750.0577392578125}}]},{"frame_index":410,"timestamp":6.833333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8116711974143982,"bbox":{"x1":150.2655029296875,"y1":0.0,"x2":1912.2813720703125,"y2":750.039794921875}}]},{"frame_index":415,"timestamp":6.916666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8134888410568237,"bbox":{"x1":148.82244873046875,"y1":0.0,"x2":1912.2607421875,"y2":750.0569458007812}}]},{"frame_index":420,"timestamp":7.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8118507862091064,"bbox":{"x1":149.97894287109375,"y1":0.0,"x2":1912.26904296875,"y2":750.0438842773438}}]},{"frame_index":425,"timestamp":7.083333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8132055997848511,"bbox":{"x1":149.3463134765625,"y1":0.0,"x2":1912.2440185546875,"y2":750.045654296875}}]},{"frame_index":430,"timestamp":7.166666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8117409944534302,"bbox":{"x1":149.94891357421875,"y1":0.0,"x2":1912.288330078125,"y2":750.0497436523438}}]},{"frame_index":435,"timestamp":7.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8134037852287292,"bbox":{"x1":149.02130126953125,"y1":0.0,"x2":1912.2593994140625,"y2":750.05615234375}}]},{"frame_index":440,"timestamp":7.333333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8117821216583252,"bbox":{"x1":149.8963623046875,"y1":0.0,"x2":1912.280517578125,"y2":750.035400390625}}]},{"frame_index":445,"timestamp":7.416666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8131605982780457,"bbox":{"x1":149.537109375,"y1":0.0,"x2":1912.2392578125,"y2":750.0535888671875}}]},{"frame_index":450,"timestamp":7.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.811744213104248,"bbox":{"x1":150.0985107421875,"y1":0.0,"x2":1912.2930908203125,"y2":750.0430297851562}}]},{"frame_index":455,"timestamp":7.583333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8135476112365723,"bbox":{"x1":149.08062744140625,"y1":0.0,"x2":1912.2520751953125,"y2":750.0547485351562}}]},{"frame_index":460,"timestamp":7.666666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8117302656173706,"bbox":{"x1":150.12744140625,"y1":0.0,"x2":1912.2572021484375,"y2":750.04736328125}}]},{"frame_index":465,"timestamp":7.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8134121298789978,"bbox":{"x1":149.3492431640625,"y1":0.0,"x2":1912.2498779296875,"y2":750.0525512695312}}]},{"frame_index":470,"timestamp":7.833333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8117992877960205,"bbox":{"x1":150.1329345703125,"y1":0.0,"x2":1912.27294921875,"y2":750.0428466796875}}]},{"frame_index":475,"timestamp":7.916666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.813420295715332,"bbox":{"x1":149.1448974609375,"y1":0.0,"x2":1912.2528076171875,"y2":750.0545654296875}}]},{"frame_index":480,"timestamp":8.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8108653426170349,"bbox":{"x1":175.07574462890625,"y1":0.0,"x2":1913.46435546875,"y2":749.5113525390625}}]},{"frame_index":485,"timestamp":8.083333333333334,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.821948230266571,"bbox":{"x1":112.70343017578125,"y1":1.0990219116210938,"x2":1914.38623046875,"y2":751.6246948242188}}]},{"frame_index":490,"timestamp":8.166666666666666,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8317933082580566,"bbox":{"x1":0.0,"y1":0.0,"x2":1897.927001953125,"y2":749.7998046875}}]},{"frame_index":495,"timestamp":8.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8464802503585815,"bbox":{"x1":0.0,"y1":0.0,"x2":1897.867431640625,"y2":749.97705078125}}]},{"frame_index":505,"timestamp":8.416666666666666,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.5585950613021851,"bbox":{"x1":26.23388671875,"y1":36.99407958984375,"x2":1797.369873046875,"y2":838.5770874023438}}]},{"frame_index":515,"timestamp":8.583333333333334,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.5529310703277588,"bbox":{"x1":0.0,"y1":0.0,"x2":1688.439208984375,"y2":846.0734252929688}}]},{"frame_index":520,"timestamp":8.666666666666666,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.5814114809036255,"bbox":{"x1":21.0267333984375,"y1":0.0,"x2":1905.7532958984375,"y2":848.0986328125}}]},{"frame_index":525,"timestamp":8.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.502072811126709,"bbox":{"x1":23.34906005859375,"y1":4.11749267578125,"x2":1903.4659423828125,"y2":846.573486328125}}]},{"frame_index":615,"timestamp":10.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.5082385540008545,"bbox":{"x1":0.958740234375,"y1":0.0,"x2":1763.43017578125,"y2":1032.0}}]},{"frame_index":620,"timestamp":10.333333333333334,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.5278165936470032,"bbox":{"x1":0.0,"y1":3.90728759765625,"x2":1715.5799560546875,"y2":1032.0}}]},{"frame_index":630,"timestamp":10.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6078605055809021,"bbox":{"x1":360.9371337890625,"y1":197.33432006835938,"x2":1537.5347900390625,"y2":1032.0}}]},{"frame_index":640,"timestamp":10.666666666666666,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8781970143318176,"bbox":{"x1":370.9910888671875,"y1":5.556243896484375,"x2":1572.952880859375,"y2":987.9505615234375}}]},{"frame_index":645,"timestamp":10.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6884807348251343,"bbox":{"x1":369.26092529296875,"y1":314.257080078125,"x2":1539.781494140625,"y2":1026.961181640625}}]},{"frame_index":650,"timestamp":10.833333333333334,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8491647243499756,"bbox":{"x1":367.81915283203125,"y1":5.40966796875,"x2":1547.997802734375,"y2":971.16064453125}}]},{"frame_index":655,"timestamp":10.916666666666666,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.847009539604187,"bbox":{"x1":367.698486328125,"y1":5.901214599609375,"x2":1546.4482421875,"y2":967.0819091796875}}]},{"frame_index":660,"timestamp":11.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8506901860237122,"bbox":{"x1":367.90850830078125,"y1":5.550201416015625,"x2":1547.756103515625,"y2":968.561279296875}}]},{"frame_index":665,"timestamp":11.083333333333334,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8384003639221191,"bbox":{"x1":367.7757568359375,"y1":6.537506103515625,"x2":1545.595947265625,"y2":967.186767578125}}]},{"frame_index":670,"timestamp":11.166666666666666,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8482336401939392,"bbox":{"x1":367.63360595703125,"y1":6.7320556640625,"x2":1546.5838623046875,"y2":968.3829345703125}}]},{"frame_index":675,"timestamp":11.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8432427048683167,"bbox":{"x1":367.6102294921875,"y1":7.35919189453125,"x2":1545.167724609375,"y2":967.275146484375}}]},{"frame_index":680,"timestamp":11.333333333333334,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8518657088279724,"bbox":{"x1":367.645751953125,"y1":6.612945556640625,"x2":1544.2841796875,"y2":967.2603759765625}}]},{"frame_index":685,"timestamp":11.416666666666666,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8719554543495178,"bbox":{"x1":368.2001953125,"y1":6.580718994140625,"x2":1550.428466796875,"y2":967.9033813476562}}]},{"frame_index":690,"timestamp":11.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8701145052909851,"bbox":{"x1":367.91729736328125,"y1":5.972442626953125,"x2":1544.28076171875,"y2":966.4044189453125}}]},{"frame_index":695,"timestamp":11.583333333333334,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8647552132606506,"bbox":{"x1":367.85870361328125,"y1":6.552337646484375,"x2":1543.720947265625,"y2":965.064453125}}]},{"frame_index":700,"timestamp":11.666666666666666,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8700059056282043,"bbox":{"x1":367.91497802734375,"y1":5.97674560546875,"x2":1544.2269287109375,"y2":966.4568481445312}}]},{"frame_index":705,"timestamp":11.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8648622035980225,"bbox":{"x1":367.84619140625,"y1":6.580535888671875,"x2":1543.68994140625,"y2":965.0399169921875}}]},{"frame_index":710,"timestamp":11.833333333333334,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8699119687080383,"bbox":{"x1":367.9266357421875,"y1":5.9853515625,"x2":1544.225830078125,"y2":966.353759765625}}]},{"frame_index":715,"timestamp":11.916666666666666,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8648731708526611,"bbox":{"x1":367.861083984375,"y1":6.579803466796875,"x2":1543.714599609375,"y2":965.0594482421875}}]},{"frame_index":720,"timestamp":12.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8699251413345337,"bbox":{"x1":367.89691162109375,"y1":5.95477294921875,"x2":1544.1968994140625,"y2":966.4193115234375}}]},{"frame_index":725,"timestamp":12.083333333333334,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8720656633377075,"bbox":{"x1":344.6719970703125,"y1":15.207275390625,"x2":1585.4609375,"y2":1032.0}}]},{"frame_index":730,"timestamp":12.166666666666666,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7446766495704651,"bbox":{"x1":373.22247314453125,"y1":17.60467529296875,"x2":1535.904052734375,"y2":986.637451171875}}]},{"frame_index":735,"timestamp":12.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8113176822662354,"bbox":{"x1":367.79425048828125,"y1":107.7813720703125,"x2":1555.6651611328125,"y2":1032.0}}]},{"frame_index":745,"timestamp":12.416666666666666,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.579938530921936,"bbox":{"x1":0.0,"y1":8.7557373046875,"x2":1634.9490966796875,"y2":1032.0}}]},{"frame_index":750,"timestamp":12.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.53155517578125,"bbox":{"x1":0.64251708984375,"y1":0.0,"x2":1786.931884765625,"y2":1032.0}}]},{"frame_index":755,"timestamp":12.583333333333334,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6984230875968933,"bbox":{"x1":0.0,"y1":0.0,"x2":1621.068603515625,"y2":1032.0}}]},{"frame_index":760,"timestamp":12.666666666666666,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8121775388717651,"bbox":{"x1":0.0,"y1":0.0,"x2":1615.0576171875,"y2":1032.0}}]},{"frame_index":765,"timestamp":12.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8134671449661255,"bbox":{"x1":0.0,"y1":0.0,"x2":1582.423095703125,"y2":1032.0}}]},{"frame_index":770,"timestamp":12.833333333333334,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7805285453796387,"bbox":{"x1":0.0,"y1":0.0,"x2":1582.189208984375,"y2":1032.0}}]},{"frame_index":775,"timestamp":12.916666666666666,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7639356851577759,"bbox":{"x1":0.0,"y1":0.0,"x2":1593.1329345703125,"y2":1032.0}}]},{"frame_index":780,"timestamp":13.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.738947331905365,"bbox":{"x1":0.0,"y1":0.0,"x2":1594.4110107421875,"y2":1032.0}}]},{"frame_index":785,"timestamp":13.083333333333334,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7429975867271423,"bbox":{"x1":0.0,"y1":0.0,"x2":1595.360595703125,"y2":1032.0}}]},{"frame_index":790,"timestamp":13.166666666666666,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7532193064689636,"bbox":{"x1":0.0,"y1":0.0,"x2":1601.4246826171875,"y2":1032.0}}]},{"frame_index":795,"timestamp":13.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7563284039497375,"bbox":{"x1":0.0,"y1":0.0,"x2":1600.81396484375,"y2":1032.0}}]},{"frame_index":800,"timestamp":13.333333333333334,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.756536066532135,"bbox":{"x1":0.0,"y1":0.0,"x2":1599.6536865234375,"y2":1032.0}}]},{"frame_index":805,"timestamp":13.416666666666666,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7743287086486816,"bbox":{"x1":0.0,"y1":0.0,"x2":1600.08544921875,"y2":1032.0}}]},{"frame_index":810,"timestamp":13.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7145264744758606,"bbox":{"x1":0.0,"y1":0.0,"x2":1596.753662109375,"y2":1032.0}}]},{"frame_index":815,"timestamp":13.583333333333334,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7159407734870911,"bbox":{"x1":0.0,"y1":0.0,"x2":1596.8287353515625,"y2":1032.0}}]},{"frame_index":820,"timestamp":13.666666666666666,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7115646004676819,"bbox":{"x1":0.0,"y1":0.0,"x2":1597.2235107421875,"y2":1032.0}}]},{"frame_index":825,"timestamp":13.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7118437886238098,"bbox":{"x1":0.0,"y1":0.0,"x2":1599.025634765625,"y2":1032.0}}]},{"frame_index":935,"timestamp":15.583333333333334,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.537624180316925,"bbox":{"x1":0.0,"y1":5.9182891845703125,"x2":1913.8641357421875,"y2":750.9744262695312}}]},{"frame_index":940,"timestamp":15.666666666666666,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.5571244359016418,"bbox":{"x1":0.0,"y1":5.314292907714844,"x2":1913.728515625,"y2":750.2667846679688}}]},{"frame_index":945,"timestamp":15.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.5865899324417114,"bbox":{"x1":0.0,"y1":4.5011444091796875,"x2":1913.417724609375,"y2":748.3153076171875}}]},{"frame_index":950,"timestamp":15.833333333333334,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.5747115612030029,"bbox":{"x1":0.0,"y1":4.7946624755859375,"x2":1913.45068359375,"y2":749.2520751953125}}]},{"frame_index":955,"timestamp":15.916666666666666,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.5660452246665955,"bbox":{"x1":0.0,"y1":5.0485382080078125,"x2":1913.620361328125,"y2":749.1915283203125}}]},{"frame_index":960,"timestamp":16.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.564620852470398,"bbox":{"x1":0.0,"y1":4.997955322265625,"x2":1914.64892578125,"y2":749.39599609375}}]},{"frame_index":965,"timestamp":16.083333333333332,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8010910153388977,"bbox":{"x1":0.0,"y1":127.3348388671875,"x2":1498.8916015625,"y2":957.236328125}}]},{"frame_index":1295,"timestamp":21.583333333333332,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.5505084991455078,"bbox":{"x1":0.0,"y1":6.8810577392578125,"x2":1913.86376953125,"y2":750.4451904296875}}]},{"frame_index":1570,"timestamp":26.166666666666668,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8592601418495178,"bbox":{"x1":0.0,"y1":0.0,"x2":1903.953125,"y2":976.8114013671875}}]},{"frame_index":1575,"timestamp":26.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.897194504737854,"bbox":{"x1":0.0,"y1":0.0,"x2":1907.8326416015625,"y2":971.931884765625}}]},{"frame_index":1580,"timestamp":26.333333333333332,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9021657705307007,"bbox":{"x1":0.0,"y1":0.0,"x2":1905.392578125,"y2":971.0460205078125}}]},{"frame_index":1585,"timestamp":26.416666666666668,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9046535491943359,"bbox":{"x1":0.0,"y1":0.0,"x2":1908.2457275390625,"y2":972.2913208007812}}]},{"frame_index":1590,"timestamp":26.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9017577767372131,"bbox":{"x1":0.0,"y1":0.0,"x2":1907.62353515625,"y2":972.79052734375}}]},{"frame_index":1595,"timestamp":26.583333333333332,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.899189293384552,"bbox":{"x1":0.0,"y1":0.0,"x2":1907.291015625,"y2":973.640625}}]},{"frame_index":1600,"timestamp":26.666666666666668,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8981793522834778,"bbox":{"x1":0.0,"y1":0.0,"x2":1906.65673828125,"y2":973.1168212890625}}]},{"frame_index":1605,"timestamp":26.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.899639368057251,"bbox":{"x1":0.0,"y1":0.0,"x2":1906.5655517578125,"y2":973.2438354492188}}]},{"frame_index":1610,"timestamp":26.833333333333332,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9013547897338867,"bbox":{"x1":0.0,"y1":0.0,"x2":1907.9150390625,"y2":973.6868896484375}}]},{"frame_index":1615,"timestamp":26.916666666666668,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8981751203536987,"bbox":{"x1":0.0,"y1":0.0,"x2":1909.37939453125,"y2":972.5543212890625}}]},{"frame_index":1620,"timestamp":27.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.892707884311676,"bbox":{"x1":0.0,"y1":0.0,"x2":1904.839599609375,"y2":972.8838500976562}}]},{"frame_index":1625,"timestamp":27.083333333333332,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8996134996414185,"bbox":{"x1":0.0,"y1":0.0,"x2":1907.900390625,"y2":973.76416015625}}]},{"frame_index":1630,"timestamp":27.166666666666668,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8935791850090027,"bbox":{"x1":0.0,"y1":0.0,"x2":1908.07763671875,"y2":973.44970703125}}]},{"frame_index":1635,"timestamp":27.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.897917628288269,"bbox":{"x1":0.0,"y1":0.0,"x2":1908.040283203125,"y2":973.9508056640625}}]},{"frame_index":1640,"timestamp":27.333333333333332,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8883500695228577,"bbox":{"x1":0.1314697265625,"y1":0.0,"x2":1902.5863037109375,"y2":971.8331909179688}}]},{"frame_index":1645,"timestamp":27.416666666666668,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8949224352836609,"bbox":{"x1":0.0,"y1":0.0,"x2":1907.446044921875,"y2":974.447021484375}}]},{"frame_index":1650,"timestamp":27.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.860163688659668,"bbox":{"x1":0.0,"y1":0.0,"x2":1856.8150634765625,"y2":959.4033203125}}]},{"frame_index":1655,"timestamp":27.583333333333332,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9024228453636169,"bbox":{"x1":0.0,"y1":0.0,"x2":1890.3438720703125,"y2":892.17626953125}}]},{"frame_index":1730,"timestamp":28.833333333333332,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.583353579044342,"bbox":{"x1":28.253173828125,"y1":0.0,"x2":1783.6585693359375,"y2":887.5301513671875}}]},{"frame_index":1735,"timestamp":28.916666666666668,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9000687003135681,"bbox":{"x1":1.39508056640625,"y1":0.0,"x2":1916.60986328125,"y2":912.8882446289062}}]},{"frame_index":1740,"timestamp":29.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7040265798568726,"bbox":{"x1":14.9842529296875,"y1":0.0,"x2":1760.0302734375,"y2":951.3059692382812}}]},{"frame_index":1745,"timestamp":29.083333333333332,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8901846408843994,"bbox":{"x1":0.0,"y1":0.0,"x2":1900.9420166015625,"y2":967.2335205078125}}]},{"frame_index":1750,"timestamp":29.166666666666668,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9100750088691711,"bbox":{"x1":0.0,"y1":0.0,"x2":1903.5322265625,"y2":966.8640747070312}}]},{"frame_index":1755,"timestamp":29.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9013808369636536,"bbox":{"x1":0.23583984375,"y1":0.0,"x2":1906.2476806640625,"y2":971.1895751953125}}]},{"frame_index":1760,"timestamp":29.333333333333332,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9006956219673157,"bbox":{"x1":4.7310791015625,"y1":0.0,"x2":1867.98193359375,"y2":953.7185668945312}}]},{"frame_index":1765,"timestamp":29.416666666666668,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8949994444847107,"bbox":{"x1":0.49127197265625,"y1":0.0,"x2":1900.272705078125,"y2":971.5746459960938}}]},{"frame_index":1770,"timestamp":29.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8988617062568665,"bbox":{"x1":0.4130859375,"y1":0.0,"x2":1901.6173095703125,"y2":968.8046264648438}}]},{"frame_index":1775,"timestamp":29.583333333333332,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8882448077201843,"bbox":{"x1":0.52789306640625,"y1":0.0,"x2":1902.7774658203125,"y2":968.5460815429688}}]},{"frame_index":1780,"timestamp":29.666666666666668,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8976516723632812,"bbox":{"x1":0.336181640625,"y1":0.0,"x2":1901.281494140625,"y2":969.5315551757812}}]},{"frame_index":1785,"timestamp":29.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9005934000015259,"bbox":{"x1":0.1402587890625,"y1":0.0,"x2":1902.3988037109375,"y2":969.2928466796875}}]},{"frame_index":1790,"timestamp":29.833333333333332,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8763847947120667,"bbox":{"x1":6.20123291015625,"y1":0.0,"x2":1882.3685302734375,"y2":958.4536743164062}}]},{"frame_index":1795,"timestamp":29.916666666666668,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8891528844833374,"bbox":{"x1":0.92816162109375,"y1":0.0,"x2":1903.843994140625,"y2":968.6187744140625}}]},{"frame_index":1800,"timestamp":30.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8955145478248596,"bbox":{"x1":0.6492919921875,"y1":0.0,"x2":1902.506103515625,"y2":969.601318359375}}]},{"frame_index":1805,"timestamp":30.083333333333332,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8964333534240723,"bbox":{"x1":0.299560546875,"y1":0.0,"x2":1900.7537841796875,"y2":969.5350341796875}}]},{"frame_index":1810,"timestamp":30.166666666666668,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.897243082523346,"bbox":{"x1":0.2603759765625,"y1":0.0,"x2":1900.93798828125,"y2":968.947265625}}]},{"frame_index":1815,"timestamp":30.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8956013321876526,"bbox":{"x1":0.52001953125,"y1":0.0,"x2":1900.7677001953125,"y2":969.027099609375}}]},{"frame_index":1820,"timestamp":30.333333333333332,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9025285840034485,"bbox":{"x1":0.23675537109375,"y1":0.0,"x2":1900.85791015625,"y2":968.6339721679688}}]},{"frame_index":1825,"timestamp":30.416666666666668,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9086796641349792,"bbox":{"x1":0.42022705078125,"y1":0.0,"x2":1901.76904296875,"y2":969.2144165039062}}]},{"frame_index":1830,"timestamp":30.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9076694250106812,"bbox":{"x1":0.4259033203125,"y1":0.0,"x2":1901.96142578125,"y2":968.8786010742188}}]},{"frame_index":1835,"timestamp":30.583333333333332,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9091946482658386,"bbox":{"x1":0.277587890625,"y1":0.0,"x2":1901.0068359375,"y2":969.428955078125}}]},{"frame_index":1895,"timestamp":31.583333333333332,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8682793974876404,"bbox":{"x1":6.3819580078125,"y1":18.80419921875,"x2":1916.965576171875,"y2":995.8771362304688}}]},{"frame_index":1900,"timestamp":31.666666666666668,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9001632928848267,"bbox":{"x1":19.51171875,"y1":0.0,"x2":1916.0760498046875,"y2":1005.3231811523438}}]},{"frame_index":1905,"timestamp":31.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9145445823669434,"bbox":{"x1":0.0,"y1":48.26312255859375,"x2":1905.090087890625,"y2":997.376953125}}]},{"frame_index":1910,"timestamp":31.833333333333332,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.929643988609314,"bbox":{"x1":0.0,"y1":0.0,"x2":1915.1334228515625,"y2":1032.0}}]},{"frame_index":1915,"timestamp":31.916666666666668,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9150084257125854,"bbox":{"x1":3.727294921875,"y1":12.38873291015625,"x2":1918.2689208984375,"y2":1032.0}}]},{"frame_index":1920,"timestamp":32.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9287175536155701,"bbox":{"x1":0.0,"y1":0.0,"x2":1919.7308349609375,"y2":1032.0}}]},{"frame_index":1925,"timestamp":32.083333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9225472807884216,"bbox":{"x1":0.0,"y1":0.0,"x2":1919.93115234375,"y2":1032.0}}]},{"frame_index":1930,"timestamp":32.166666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9178728461265564,"bbox":{"x1":0.0,"y1":0.0,"x2":1919.3580322265625,"y2":1032.0}}]},{"frame_index":1935,"timestamp":32.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9337431192398071,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":1940,"timestamp":32.333333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9267271161079407,"bbox":{"x1":0.0,"y1":0.0,"x2":1919.5382080078125,"y2":1032.0}}]},{"frame_index":1945,"timestamp":32.416666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9199799299240112,"bbox":{"x1":0.0,"y1":0.0,"x2":1919.7542724609375,"y2":1032.0}}]},{"frame_index":1950,"timestamp":32.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9240388870239258,"bbox":{"x1":0.0,"y1":0.0,"x2":1919.4107666015625,"y2":1032.0}}]},{"frame_index":1955,"timestamp":32.583333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9304503202438354,"bbox":{"x1":0.0,"y1":0.0,"x2":1919.9073486328125,"y2":1032.0}}]},{"frame_index":1960,"timestamp":32.666666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9283565878868103,"bbox":{"x1":0.0,"y1":0.0,"x2":1919.345947265625,"y2":1032.0}}]},{"frame_index":1965,"timestamp":32.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9064288139343262,"bbox":{"x1":1.19439697265625,"y1":0.0,"x2":1919.1962890625,"y2":1032.0}}]},{"frame_index":1970,"timestamp":32.833333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9315518140792847,"bbox":{"x1":18.19024658203125,"y1":7.141845703125,"x2":1918.9912109375,"y2":1032.0}}]},{"frame_index":1975,"timestamp":32.916666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9062952399253845,"bbox":{"x1":0.04248046875,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":1980,"timestamp":33.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.703993022441864,"bbox":{"x1":65.16375732421875,"y1":0.0,"x2":1915.321533203125,"y2":1032.0}}]},{"frame_index":1985,"timestamp":33.083333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6483928561210632,"bbox":{"x1":110.23809814453125,"y1":0.0,"x2":1913.07666015625,"y2":1032.0}}]},{"frame_index":1990,"timestamp":33.166666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7209875583648682,"bbox":{"x1":16.311767578125,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":1995,"timestamp":33.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8401659727096558,"bbox":{"x1":3.4090576171875,"y1":0.11865234375,"x2":1920.0,"y2":1032.0}}]},{"frame_index":2000,"timestamp":33.333333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7029253244400024,"bbox":{"x1":0.0,"y1":1.333740234375,"x2":1918.3568115234375,"y2":1032.0}}]},{"frame_index":2005,"timestamp":33.416666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.868074893951416,"bbox":{"x1":0.0,"y1":0.0,"x2":1914.044189453125,"y2":1032.0}}]},{"frame_index":2010,"timestamp":33.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8438687324523926,"bbox":{"x1":2.5704345703125,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":2015,"timestamp":33.583333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7624219655990601,"bbox":{"x1":1.28521728515625,"y1":4.991455078125,"x2":1916.6707763671875,"y2":1032.0}}]},{"frame_index":2020,"timestamp":33.666666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6103001832962036,"bbox":{"x1":0.0,"y1":1.120147705078125,"x2":1920.0,"y2":1032.0}}]},{"frame_index":2025,"timestamp":33.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6355887055397034,"bbox":{"x1":0.0,"y1":0.0,"x2":1912.9010009765625,"y2":1032.0}}]},{"frame_index":2030,"timestamp":33.833333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8872549533843994,"bbox":{"x1":0.0,"y1":0.0,"x2":1909.651611328125,"y2":1032.0}}]},{"frame_index":2035,"timestamp":33.916666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.5506064295768738,"bbox":{"x1":2.8297119140625,"y1":561.7876586914062,"x2":1913.2548828125,"y2":1032.0}}]},{"frame_index":2040,"timestamp":34.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6308697462081909,"bbox":{"x1":3.062255859375,"y1":562.8701171875,"x2":1916.0888671875,"y2":1032.0}}]},{"frame_index":2045,"timestamp":34.083333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7444043755531311,"bbox":{"x1":2.6905517578125,"y1":563.5057983398438,"x2":1917.0750732421875,"y2":1032.0}}]},{"frame_index":2050,"timestamp":34.166666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.78745436668396,"bbox":{"x1":2.586181640625,"y1":561.4542236328125,"x2":1915.8306884765625,"y2":1032.0}}]},{"frame_index":2055,"timestamp":34.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7735192179679871,"bbox":{"x1":2.2078857421875,"y1":560.6223754882812,"x2":1919.4466552734375,"y2":1032.0}}]},{"frame_index":2060,"timestamp":34.333333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6827590465545654,"bbox":{"x1":1.56317138671875,"y1":555.4874267578125,"x2":1919.845947265625,"y2":1032.0}}]},{"frame_index":2065,"timestamp":34.416666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6986066699028015,"bbox":{"x1":0.2457275390625,"y1":0.0,"x2":1918.21435546875,"y2":1032.0}}]},{"frame_index":2070,"timestamp":34.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.540937602519989,"bbox":{"x1":0.0,"y1":26.416259765625,"x2":1917.3636474609375,"y2":1032.0}}]},{"frame_index":2075,"timestamp":34.583333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6577479839324951,"bbox":{"x1":0.0,"y1":0.0,"x2":1917.13623046875,"y2":1032.0}}]},{"frame_index":2080,"timestamp":34.666666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7609483003616333,"bbox":{"x1":0.0,"y1":0.0,"x2":1919.55810546875,"y2":1032.0}}]},{"frame_index":2085,"timestamp":34.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.786324143409729,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":2090,"timestamp":34.833333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8180453777313232,"bbox":{"x1":0.93072509765625,"y1":12.00714111328125,"x2":1920.0,"y2":1032.0}}]},{"frame_index":2095,"timestamp":34.916666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7241370677947998,"bbox":{"x1":0.0,"y1":0.0,"x2":1919.3382568359375,"y2":1032.0}}]},{"frame_index":2100,"timestamp":35.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8198001384735107,"bbox":{"x1":0.0,"y1":9.90435791015625,"x2":1920.0,"y2":1032.0}}]},{"frame_index":2105,"timestamp":35.083333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9146485924720764,"bbox":{"x1":11.7850341796875,"y1":219.533203125,"x2":1920.0,"y2":1032.0}}]},{"frame_index":2110,"timestamp":35.166666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9279773235321045,"bbox":{"x1":0.1695556640625,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":2115,"timestamp":35.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9280685186386108,"bbox":{"x1":0.0,"y1":0.0,"x2":1919.8743896484375,"y2":1032.0}}]},{"frame_index":2120,"timestamp":35.333333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9337629675865173,"bbox":{"x1":0.0,"y1":0.0,"x2":1919.58837890625,"y2":1032.0}}]},{"frame_index":2125,"timestamp":35.416666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9340049028396606,"bbox":{"x1":0.0,"y1":0.0,"x2":1919.5264892578125,"y2":1032.0}}]},{"frame_index":2130,"timestamp":35.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9375618696212769,"bbox":{"x1":0.0,"y1":0.0,"x2":1919.7440185546875,"y2":1032.0}}]},{"frame_index":2135,"timestamp":35.583333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9391255974769592,"bbox":{"x1":0.0,"y1":0.0,"x2":1919.8773193359375,"y2":1032.0}}]},{"frame_index":2140,"timestamp":35.666666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9296606779098511,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":2145,"timestamp":35.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9338522553443909,"bbox":{"x1":0.0,"y1":0.0,"x2":1919.7425537109375,"y2":1032.0}}]},{"frame_index":2150,"timestamp":35.833333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9435814619064331,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":2155,"timestamp":35.916666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9433205127716064,"bbox":{"x1":0.0,"y1":0.0,"x2":1919.878662109375,"y2":1032.0}}]},{"frame_index":2160,"timestamp":36.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8541522026062012,"bbox":{"x1":0.0,"y1":0.0,"x2":1913.82275390625,"y2":899.441162109375}}]},{"frame_index":2210,"timestamp":36.833333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8726850152015686,"bbox":{"x1":0.0,"y1":110.51486206054688,"x2":1901.69970703125,"y2":1026.083251953125}}]},{"frame_index":2215,"timestamp":36.916666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8690317869186401,"bbox":{"x1":0.0,"y1":117.18759155273438,"x2":1900.4256591796875,"y2":1025.015869140625}}]},{"frame_index":2220,"timestamp":37.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8860617280006409,"bbox":{"x1":0.0,"y1":115.84121704101562,"x2":1892.84130859375,"y2":1028.3955078125}}]},{"frame_index":2225,"timestamp":37.083333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8791208267211914,"bbox":{"x1":0.0,"y1":107.50827026367188,"x2":1891.2528076171875,"y2":1026.4752197265625}}]},{"frame_index":2230,"timestamp":37.166666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.879522979259491,"bbox":{"x1":0.0,"y1":102.98492431640625,"x2":1890.784423828125,"y2":1026.546142578125}}]},{"frame_index":2235,"timestamp":37.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8796048760414124,"bbox":{"x1":0.0,"y1":108.13961791992188,"x2":1892.4814453125,"y2":1026.1048583984375}}]},{"frame_index":2240,"timestamp":37.333333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8775893449783325,"bbox":{"x1":0.0,"y1":110.80728149414062,"x2":1892.888671875,"y2":1025.676025390625}}]},{"frame_index":2245,"timestamp":37.416666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8779640197753906,"bbox":{"x1":0.0,"y1":110.70574951171875,"x2":1893.24658203125,"y2":1025.647705078125}}]},{"frame_index":2250,"timestamp":37.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.890849232673645,"bbox":{"x1":0.0,"y1":89.02130126953125,"x2":1895.0299072265625,"y2":1028.7249755859375}}]},{"frame_index":2255,"timestamp":37.583333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8907347917556763,"bbox":{"x1":0.0,"y1":101.21722412109375,"x2":1889.12060546875,"y2":1024.0654296875}}]},{"frame_index":2260,"timestamp":37.666666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8859838247299194,"bbox":{"x1":0.0,"y1":91.765869140625,"x2":1889.255615234375,"y2":1023.7584228515625}}]},{"frame_index":2265,"timestamp":37.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8791167140007019,"bbox":{"x1":0.0,"y1":98.57620239257812,"x2":1891.333740234375,"y2":1024.1380615234375}}]},{"frame_index":2270,"timestamp":37.833333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8787299394607544,"bbox":{"x1":0.0,"y1":88.1048583984375,"x2":1891.336669921875,"y2":1023.1951904296875}}]},{"frame_index":2275,"timestamp":37.916666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8744429349899292,"bbox":{"x1":0.0,"y1":93.81326293945312,"x2":1892.2781982421875,"y2":1024.546875}}]},{"frame_index":2280,"timestamp":38.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8753830790519714,"bbox":{"x1":0.0,"y1":103.21865844726562,"x2":1892.874755859375,"y2":1023.5294189453125}}]},{"frame_index":2285,"timestamp":38.083333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8748400211334229,"bbox":{"x1":0.0,"y1":101.14187622070312,"x2":1893.0625,"y2":1024.4473876953125}}]},{"frame_index":2290,"timestamp":38.166666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8746727108955383,"bbox":{"x1":0.0,"y1":99.31704711914062,"x2":1893.198486328125,"y2":1022.8595581054688}}]},{"frame_index":2295,"timestamp":38.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8759031891822815,"bbox":{"x1":0.0,"y1":107.44940185546875,"x2":1893.5146484375,"y2":1024.349609375}}]},{"frame_index":2300,"timestamp":38.333333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8723880052566528,"bbox":{"x1":0.0,"y1":82.37200927734375,"x2":1893.2933349609375,"y2":1023.4068603515625}}]},{"frame_index":2305,"timestamp":38.416666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8721307516098022,"bbox":{"x1":0.0,"y1":89.4964599609375,"x2":1893.2933349609375,"y2":1024.1971435546875}}]},{"frame_index":2310,"timestamp":38.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8722022771835327,"bbox":{"x1":0.0,"y1":82.16098022460938,"x2":1893.192626953125,"y2":1023.1290893554688}}]},{"frame_index":2315,"timestamp":38.583333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8715728521347046,"bbox":{"x1":0.0,"y1":89.56594848632812,"x2":1893.298828125,"y2":1024.1214599609375}}]},{"frame_index":2320,"timestamp":38.666666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8717248439788818,"bbox":{"x1":0.0,"y1":81.38058471679688,"x2":1893.375,"y2":1023.3492431640625}}]},{"frame_index":2325,"timestamp":38.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8712690472602844,"bbox":{"x1":0.0,"y1":88.95135498046875,"x2":1893.310302734375,"y2":1024.097900390625}}]},{"frame_index":2330,"timestamp":38.833333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8716659545898438,"bbox":{"x1":0.0,"y1":81.04348754882812,"x2":1893.2958984375,"y2":1023.33984375}}]},{"frame_index":2335,"timestamp":38.916666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8712552785873413,"bbox":{"x1":0.0,"y1":88.5406494140625,"x2":1893.3037109375,"y2":1024.0638427734375}}]},{"frame_index":2340,"timestamp":39.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8717079758644104,"bbox":{"x1":0.0,"y1":81.41665649414062,"x2":1893.3402099609375,"y2":1023.3189697265625}}]},{"frame_index":2345,"timestamp":39.083333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.871429979801178,"bbox":{"x1":0.0,"y1":88.760009765625,"x2":1893.333251953125,"y2":1024.11279296875}}]},{"frame_index":2350,"timestamp":39.166666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8715721964836121,"bbox":{"x1":0.0,"y1":81.42288208007812,"x2":1893.3328857421875,"y2":1023.3264770507812}}]},{"frame_index":2355,"timestamp":39.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8713603019714355,"bbox":{"x1":0.0,"y1":88.95217895507812,"x2":1893.330322265625,"y2":1024.120849609375}}]},{"frame_index":2360,"timestamp":39.333333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8732965588569641,"bbox":{"x1":0.0,"y1":63.416656494140625,"x2":1893.535400390625,"y2":1023.397705078125}}]},{"frame_index":2550,"timestamp":42.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.761125385761261,"bbox":{"x1":2.054443359375,"y1":0.0,"x2":1910.219970703125,"y2":1024.8936767578125}}]},{"frame_index":2555,"timestamp":42.583333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9113950729370117,"bbox":{"x1":0.0,"y1":0.0,"x2":1913.637939453125,"y2":1021.6276245117188}}]},{"frame_index":2560,"timestamp":42.666666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8877856135368347,"bbox":{"x1":4.4117431640625,"y1":0.0,"x2":1915.1678466796875,"y2":1026.824462890625}}]},{"frame_index":2600,"timestamp":43.333333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8791670799255371,"bbox":{"x1":0.0,"y1":4.606842041015625,"x2":1912.115478515625,"y2":1022.8551635742188}}]},{"frame_index":2605,"timestamp":43.416666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8495411276817322,"bbox":{"x1":0.0,"y1":0.0,"x2":1910.0394287109375,"y2":1029.4090576171875}}]},{"frame_index":2610,"timestamp":43.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.837113082408905,"bbox":{"x1":0.0,"y1":0.0,"x2":1910.00537109375,"y2":1029.61767578125}}]},{"frame_index":2615,"timestamp":43.583333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8335135579109192,"bbox":{"x1":0.0,"y1":0.0,"x2":1910.0511474609375,"y2":1027.2283935546875}}]},{"frame_index":2620,"timestamp":43.666666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8264504075050354,"bbox":{"x1":0.0,"y1":0.0,"x2":1909.9853515625,"y2":1027.15478515625}}]},{"frame_index":2625,"timestamp":43.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8298793435096741,"bbox":{"x1":0.0,"y1":0.0,"x2":1910.0540771484375,"y2":1027.189208984375}}]},{"frame_index":2630,"timestamp":43.833333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8276517391204834,"bbox":{"x1":0.0,"y1":0.0,"x2":1910.0767822265625,"y2":1027.196533203125}}]},{"frame_index":2635,"timestamp":43.916666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8287245035171509,"bbox":{"x1":0.0,"y1":0.0,"x2":1909.9639892578125,"y2":1027.257080078125}}]},{"frame_index":2640,"timestamp":44.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8283784985542297,"bbox":{"x1":0.0,"y1":0.0,"x2":1909.912353515625,"y2":1027.1822509765625}}]},{"frame_index":2645,"timestamp":44.083333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8295559287071228,"bbox":{"x1":0.0,"y1":0.0,"x2":1909.9365234375,"y2":1027.238037109375}}]},{"frame_index":2650,"timestamp":44.166666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8286882638931274,"bbox":{"x1":0.0,"y1":0.0,"x2":1909.9244384765625,"y2":1027.1800537109375}}]},{"frame_index":2655,"timestamp":44.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8293732404708862,"bbox":{"x1":0.0,"y1":0.0,"x2":1909.933837890625,"y2":1027.232666015625}}]},{"frame_index":2660,"timestamp":44.333333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8286168575286865,"bbox":{"x1":0.0,"y1":0.0,"x2":1909.9031982421875,"y2":1027.18408203125}}]},{"frame_index":2665,"timestamp":44.416666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8294301629066467,"bbox":{"x1":0.0,"y1":0.0,"x2":1909.928466796875,"y2":1027.235107421875}}]},{"frame_index":2670,"timestamp":44.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8284536004066467,"bbox":{"x1":0.0,"y1":0.0,"x2":1909.9130859375,"y2":1027.19189453125}}]},{"frame_index":2675,"timestamp":44.583333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8297276496887207,"bbox":{"x1":0.0,"y1":0.0,"x2":1909.87353515625,"y2":1027.189697265625}}]},{"frame_index":2680,"timestamp":44.666666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8261866569519043,"bbox":{"x1":0.0,"y1":0.0,"x2":1909.9013671875,"y2":1027.17578125}}]},{"frame_index":2685,"timestamp":44.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.826361358165741,"bbox":{"x1":0.0,"y1":0.0,"x2":1909.960693359375,"y2":1027.2503662109375}}]},{"frame_index":2690,"timestamp":44.833333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8337990641593933,"bbox":{"x1":0.0,"y1":0.0,"x2":1909.9281005859375,"y2":1027.125}}]},{"frame_index":2695,"timestamp":44.916666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8327874541282654,"bbox":{"x1":0.0,"y1":0.0,"x2":1909.9951171875,"y2":1027.1834716796875}}]},{"frame_index":2700,"timestamp":45.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.833860456943512,"bbox":{"x1":0.0,"y1":0.0,"x2":1909.947265625,"y2":1027.114013671875}}]},{"frame_index":2705,"timestamp":45.083333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8339715600013733,"bbox":{"x1":0.0,"y1":0.0,"x2":1909.98486328125,"y2":1027.1591796875}}]},{"frame_index":2710,"timestamp":45.166666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8334544897079468,"bbox":{"x1":0.0,"y1":0.0,"x2":1909.9713134765625,"y2":1027.11328125}}]},{"frame_index":2715,"timestamp":45.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8283442854881287,"bbox":{"x1":0.0,"y1":0.0,"x2":1910.0269775390625,"y2":1027.04443359375}}]},{"frame_index":2770,"timestamp":46.166666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8796212077140808,"bbox":{"x1":18.147216796875,"y1":0.0,"x2":1887.0626220703125,"y2":1003.7389526367188}}]},{"frame_index":2775,"timestamp":46.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8791660070419312,"bbox":{"x1":0.0,"y1":5.37835693359375,"x2":1892.3397216796875,"y2":1013.4365844726562}}]},{"frame_index":2780,"timestamp":46.333333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9016959071159363,"bbox":{"x1":0.0,"y1":4.138092041015625,"x2":1889.9315185546875,"y2":1009.4876708984375}}]},{"frame_index":2785,"timestamp":46.416666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8832134008407593,"bbox":{"x1":0.0,"y1":4.523345947265625,"x2":1891.2626953125,"y2":1009.9451293945312}}]},{"frame_index":2790,"timestamp":46.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.882714033126831,"bbox":{"x1":0.0,"y1":4.0535888671875,"x2":1891.728271484375,"y2":1009.0259399414062}}]},{"frame_index":2795,"timestamp":46.583333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8862515091896057,"bbox":{"x1":0.0,"y1":3.82470703125,"x2":1890.9276123046875,"y2":1011.1997680664062}}]},{"frame_index":2800,"timestamp":46.666666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8862928748130798,"bbox":{"x1":0.0,"y1":3.570098876953125,"x2":1892.0401611328125,"y2":1011.072509765625}}]},{"frame_index":2805,"timestamp":46.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8854890465736389,"bbox":{"x1":0.0,"y1":3.650665283203125,"x2":1891.46044921875,"y2":1010.709228515625}}]},{"frame_index":2810,"timestamp":46.833333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8840416669845581,"bbox":{"x1":0.0,"y1":3.82470703125,"x2":1891.92822265625,"y2":1011.1041870117188}}]},{"frame_index":2815,"timestamp":46.916666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9150369763374329,"bbox":{"x1":16.8709716796875,"y1":0.0,"x2":1889.13818359375,"y2":992.9166870117188}}]},{"frame_index":2820,"timestamp":47.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9076382517814636,"bbox":{"x1":18.61431884765625,"y1":0.399169921875,"x2":1891.1890869140625,"y2":990.8823852539062}}]},{"frame_index":2825,"timestamp":47.083333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8876489400863647,"bbox":{"x1":18.94830322265625,"y1":0.0,"x2":1892.412841796875,"y2":990.7239990234375}}]},{"frame_index":2830,"timestamp":47.166666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9135950803756714,"bbox":{"x1":11.6912841796875,"y1":0.30194091796875,"x2":1888.3515625,"y2":1018.03466796875}}]},{"frame_index":2835,"timestamp":47.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.850301206111908,"bbox":{"x1":0.5123291015625,"y1":5.587188720703125,"x2":1910.908447265625,"y2":1020.9332885742188}}]},{"frame_index":2840,"timestamp":47.333333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8915077447891235,"bbox":{"x1":0.0,"y1":7.4359130859375,"x2":1908.2640380859375,"y2":1001.016845703125}}]},{"frame_index":2845,"timestamp":47.416666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9082081317901611,"bbox":{"x1":0.17779541015625,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":2850,"timestamp":47.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9057877063751221,"bbox":{"x1":0.11407470703125,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":2855,"timestamp":47.583333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9082697629928589,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":2860,"timestamp":47.666666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9090335369110107,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":2865,"timestamp":47.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9126193523406982,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":2870,"timestamp":47.833333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9139043092727661,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":2875,"timestamp":47.916666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9294186234474182,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":2880,"timestamp":48.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9156869053840637,"bbox":{"x1":0.0,"y1":16.4351806640625,"x2":1920.0,"y2":1032.0}}]},{"frame_index":2885,"timestamp":48.083333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8802730441093445,"bbox":{"x1":0.0,"y1":18.352203369140625,"x2":1919.59228515625,"y2":1032.0}}]},{"frame_index":2890,"timestamp":48.166666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9126848578453064,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":2895,"timestamp":48.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.911342203617096,"bbox":{"x1":0.0,"y1":3.3724365234375,"x2":1920.0,"y2":1032.0}}]},{"frame_index":2900,"timestamp":48.333333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9217507243156433,"bbox":{"x1":0.0,"y1":1.61224365234375,"x2":1920.0,"y2":1032.0}}]},{"frame_index":2905,"timestamp":48.416666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.917397677898407,"bbox":{"x1":0.0,"y1":5.710693359375,"x2":1920.0,"y2":1032.0}}]},{"frame_index":2910,"timestamp":48.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9285734295845032,"bbox":{"x1":0.0,"y1":5.31390380859375,"x2":1919.471923828125,"y2":1032.0}}]},{"frame_index":2915,"timestamp":48.583333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9365007281303406,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":2920,"timestamp":48.666666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9361310005187988,"bbox":{"x1":0.0,"y1":2.00628662109375,"x2":1920.0,"y2":1032.0}}]},{"frame_index":2925,"timestamp":48.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9245426058769226,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":2930,"timestamp":48.833333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9307773113250732,"bbox":{"x1":0.0,"y1":4.972412109375,"x2":1911.7100830078125,"y2":1032.0}}]},{"frame_index":2935,"timestamp":48.916666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9275069236755371,"bbox":{"x1":0.0,"y1":21.02984619140625,"x2":1911.2021484375,"y2":1032.0}}]},{"frame_index":2940,"timestamp":49.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8782758712768555,"bbox":{"x1":0.01556396484375,"y1":2.57867431640625,"x2":1920.0,"y2":1032.0}}]},{"frame_index":2945,"timestamp":49.083333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9489006400108337,"bbox":{"x1":0.0,"y1":5.091796875,"x2":1919.407470703125,"y2":1032.0}}]},{"frame_index":2950,"timestamp":49.166666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9421030282974243,"bbox":{"x1":0.5555419921875,"y1":0.417388916015625,"x2":1918.9229736328125,"y2":1032.0}}]},{"frame_index":2955,"timestamp":49.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9422409534454346,"bbox":{"x1":1.33282470703125,"y1":0.0,"x2":1918.153564453125,"y2":1032.0}}]},{"frame_index":2960,"timestamp":49.333333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9439186453819275,"bbox":{"x1":0.013916015625,"y1":0.0,"x2":1918.6285400390625,"y2":1032.0}}]},{"frame_index":2965,"timestamp":49.416666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9375413656234741,"bbox":{"x1":0.0,"y1":0.0,"x2":1919.6546630859375,"y2":1032.0}}]},{"frame_index":2970,"timestamp":49.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.883971631526947,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":2975,"timestamp":49.583333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.5902008414268494,"bbox":{"x1":0.0,"y1":0.0,"x2":1842.4970703125,"y2":1032.0}}]},{"frame_index":2985,"timestamp":49.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7887771129608154,"bbox":{"x1":0.0,"y1":0.0,"x2":1854.705322265625,"y2":1032.0}}]},{"frame_index":2990,"timestamp":49.833333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7282158136367798,"bbox":{"x1":0.0,"y1":0.0,"x2":1857.8133544921875,"y2":1032.0}}]},{"frame_index":2995,"timestamp":49.916666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9018545150756836,"bbox":{"x1":0.053466796875,"y1":0.0,"x2":1848.0838623046875,"y2":1032.0}}]},{"frame_index":3000,"timestamp":50.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.826623797416687,"bbox":{"x1":0.0,"y1":0.0,"x2":1831.353271484375,"y2":1029.0537109375}}]},{"frame_index":3005,"timestamp":50.083333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8615950345993042,"bbox":{"x1":0.0,"y1":0.0,"x2":1830.4306640625,"y2":1031.5286865234375}}]},{"frame_index":3010,"timestamp":50.166666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8483903408050537,"bbox":{"x1":0.0,"y1":0.0,"x2":1834.24853515625,"y2":1032.0}}]},{"frame_index":3015,"timestamp":50.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8204028606414795,"bbox":{"x1":0.0,"y1":0.0,"x2":1832.890869140625,"y2":1032.0}}]},{"frame_index":3020,"timestamp":50.333333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8307309150695801,"bbox":{"x1":0.0,"y1":0.0,"x2":1839.04638671875,"y2":1032.0}}]},{"frame_index":3025,"timestamp":50.416666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8326295614242554,"bbox":{"x1":0.0,"y1":0.0,"x2":1837.2308349609375,"y2":1031.3486328125}}]},{"frame_index":3030,"timestamp":50.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8783361911773682,"bbox":{"x1":0.3680419921875,"y1":0.0,"x2":1851.498046875,"y2":1031.655029296875}}]},{"frame_index":3035,"timestamp":50.583333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8879542946815491,"bbox":{"x1":0.3065185546875,"y1":0.0,"x2":1851.722412109375,"y2":1031.15478515625}}]},{"frame_index":3040,"timestamp":50.666666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8306365013122559,"bbox":{"x1":25.062744140625,"y1":0.0,"x2":1913.5367431640625,"y2":1023.416015625}}]},{"frame_index":3045,"timestamp":50.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9555936455726624,"bbox":{"x1":0.79083251953125,"y1":0.0,"x2":1902.366455078125,"y2":1030.796630859375}}]},{"frame_index":3050,"timestamp":50.833333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9388313293457031,"bbox":{"x1":0.0,"y1":0.0,"x2":1885.510009765625,"y2":1032.0}}]},{"frame_index":3055,"timestamp":50.916666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9289208054542542,"bbox":{"x1":0.0,"y1":0.0,"x2":1914.52587890625,"y2":1032.0}}]},{"frame_index":3060,"timestamp":51.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8968070149421692,"bbox":{"x1":0.0,"y1":0.0,"x2":1915.7142333984375,"y2":1032.0}}]},{"frame_index":3065,"timestamp":51.083333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8817276954650879,"bbox":{"x1":0.0,"y1":0.0,"x2":1917.836181640625,"y2":1032.0}}]},{"frame_index":3070,"timestamp":51.166666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8939394354820251,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3075,"timestamp":51.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9142849445343018,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3080,"timestamp":51.333333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9151620864868164,"bbox":{"x1":14.83355712890625,"y1":0.0,"x2":1915.972900390625,"y2":1032.0}}]},{"frame_index":3085,"timestamp":51.416666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9205292463302612,"bbox":{"x1":10.33575439453125,"y1":0.0,"x2":1916.349609375,"y2":1032.0}}]},{"frame_index":3090,"timestamp":51.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9078547954559326,"bbox":{"x1":2.77587890625,"y1":0.0,"x2":1916.8194580078125,"y2":1032.0}}]},{"frame_index":3095,"timestamp":51.583333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9007942080497742,"bbox":{"x1":0.114990234375,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3100,"timestamp":51.666666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8969152569770813,"bbox":{"x1":0.0,"y1":0.0,"x2":1916.453857421875,"y2":1032.0}}]},{"frame_index":3105,"timestamp":51.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8965425491333008,"bbox":{"x1":0.0,"y1":0.167083740234375,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3110,"timestamp":51.833333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8867030143737793,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3115,"timestamp":51.916666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.891778290271759,"bbox":{"x1":0.0,"y1":0.65478515625,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3120,"timestamp":52.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8958038091659546,"bbox":{"x1":0.0,"y1":0.5064697265625,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3125,"timestamp":52.083333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.892753541469574,"bbox":{"x1":0.0,"y1":0.623199462890625,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3130,"timestamp":52.166666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8951253294944763,"bbox":{"x1":0.0,"y1":0.612396240234375,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3135,"timestamp":52.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8959887027740479,"bbox":{"x1":0.0,"y1":0.65679931640625,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3140,"timestamp":52.333333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8953464031219482,"bbox":{"x1":0.0,"y1":0.729949951171875,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3145,"timestamp":52.416666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9066287875175476,"bbox":{"x1":0.0,"y1":2.28424072265625,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3150,"timestamp":52.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9099283814430237,"bbox":{"x1":0.0,"y1":2.291748046875,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3155,"timestamp":52.583333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9073171615600586,"bbox":{"x1":0.00640869140625,"y1":2.430450439453125,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3160,"timestamp":52.666666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.898158848285675,"bbox":{"x1":0.043212890625,"y1":2.8399658203125,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3165,"timestamp":52.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9158115983009338,"bbox":{"x1":0.8250732421875,"y1":0.0,"x2":1916.7169189453125,"y2":1032.0}}]},{"frame_index":3170,"timestamp":52.833333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.904832124710083,"bbox":{"x1":2.608154296875,"y1":0.0,"x2":1916.4638671875,"y2":1032.0}}]},{"frame_index":3175,"timestamp":52.916666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8929591178894043,"bbox":{"x1":17.880615234375,"y1":0.0,"x2":1917.878173828125,"y2":1032.0}}]},{"frame_index":3180,"timestamp":53.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9137519001960754,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3185,"timestamp":53.083333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9161977767944336,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3190,"timestamp":53.166666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9333534836769104,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3195,"timestamp":53.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9354737997055054,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3200,"timestamp":53.333333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9355475902557373,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3205,"timestamp":53.416666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9358626008033752,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3210,"timestamp":53.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9359707832336426,"bbox":{"x1":0.046875,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3215,"timestamp":53.583333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9255119562149048,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3220,"timestamp":53.666666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9272428154945374,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3225,"timestamp":53.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9289534687995911,"bbox":{"x1":0.10107421875,"y1":1.190093994140625,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3230,"timestamp":53.833333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9212982058525085,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3235,"timestamp":53.916666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9225229024887085,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3240,"timestamp":54.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9281564354896545,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3245,"timestamp":54.083333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9288444519042969,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3250,"timestamp":54.166666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.925563633441925,"bbox":{"x1":0.21990966796875,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3255,"timestamp":54.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9239797592163086,"bbox":{"x1":0.23455810546875,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3260,"timestamp":54.333333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9243390560150146,"bbox":{"x1":0.22412109375,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3265,"timestamp":54.416666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9231548309326172,"bbox":{"x1":0.2061767578125,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3270,"timestamp":54.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9272129535675049,"bbox":{"x1":0.12322998046875,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3275,"timestamp":54.583333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9192805886268616,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3280,"timestamp":54.666666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9030740857124329,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3285,"timestamp":54.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.913771390914917,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3290,"timestamp":54.833333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9065921306610107,"bbox":{"x1":0.0,"y1":16.789764404296875,"x2":1918.943359375,"y2":1032.0}}]},{"frame_index":3295,"timestamp":54.916666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9150485396385193,"bbox":{"x1":1.84552001953125,"y1":4.12335205078125,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3300,"timestamp":55.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8906826972961426,"bbox":{"x1":1.1986083984375,"y1":2.6246337890625,"x2":1914.9140625,"y2":1020.1199340820312}}]},{"frame_index":3305,"timestamp":55.083333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.86854487657547,"bbox":{"x1":12.93841552734375,"y1":4.13726806640625,"x2":1909.2681884765625,"y2":1024.6907958984375}}]},{"frame_index":3310,"timestamp":55.166666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8859178423881531,"bbox":{"x1":13.4417724609375,"y1":3.31475830078125,"x2":1909.18212890625,"y2":1030.058837890625}}]},{"frame_index":3315,"timestamp":55.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9193149209022522,"bbox":{"x1":12.18988037109375,"y1":0.0,"x2":1912.089599609375,"y2":1029.2559814453125}}]},{"frame_index":3320,"timestamp":55.333333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8983796238899231,"bbox":{"x1":14.47283935546875,"y1":0.0,"x2":1912.3516845703125,"y2":1017.626953125}}]},{"frame_index":3325,"timestamp":55.416666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9183785319328308,"bbox":{"x1":0.7921142578125,"y1":0.0,"x2":1914.54345703125,"y2":1032.0}}]},{"frame_index":3330,"timestamp":55.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9258253574371338,"bbox":{"x1":20.23223876953125,"y1":0.0,"x2":1905.55126953125,"y2":1032.0}}]},{"frame_index":3335,"timestamp":55.583333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9082978963851929,"bbox":{"x1":16.877197265625,"y1":0.0,"x2":1885.129638671875,"y2":1000.8630981445312}}]},{"frame_index":3340,"timestamp":55.666666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9322251081466675,"bbox":{"x1":16.96124267578125,"y1":0.0,"x2":1909.44287109375,"y2":1032.0}}]},{"frame_index":3345,"timestamp":55.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8914089798927307,"bbox":{"x1":17.17364501953125,"y1":0.28729248046875,"x2":1895.970947265625,"y2":997.4820556640625}}]},{"frame_index":3350,"timestamp":55.833333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.894203782081604,"bbox":{"x1":17.1126708984375,"y1":0.400360107421875,"x2":1896.05419921875,"y2":997.861083984375}}]},{"frame_index":3355,"timestamp":55.916666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8859774470329285,"bbox":{"x1":14.8817138671875,"y1":1.084991455078125,"x2":1895.9630126953125,"y2":997.566650390625}}]},{"frame_index":3360,"timestamp":56.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.89014732837677,"bbox":{"x1":14.756103515625,"y1":0.373809814453125,"x2":1895.9091796875,"y2":996.4278564453125}}]},{"frame_index":3365,"timestamp":56.083333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.890740156173706,"bbox":{"x1":14.252197265625,"y1":0.35614013671875,"x2":1895.732666015625,"y2":996.4458618164062}}]},{"frame_index":3370,"timestamp":56.166666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8834702372550964,"bbox":{"x1":14.08154296875,"y1":0.845855712890625,"x2":1895.1796875,"y2":995.053466796875}}]},{"frame_index":3375,"timestamp":56.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8971960544586182,"bbox":{"x1":12.737548828125,"y1":0.0,"x2":1901.6583251953125,"y2":1008.8145751953125}}]},{"frame_index":3380,"timestamp":56.333333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.5867062211036682,"bbox":{"x1":0.0,"y1":27.2127685546875,"x2":1916.5909423828125,"y2":1032.0}}]},{"frame_index":3385,"timestamp":56.416666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8244414925575256,"bbox":{"x1":0.0,"y1":0.0,"x2":1873.2769775390625,"y2":1030.2835693359375}}]},{"frame_index":3390,"timestamp":56.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7977373600006104,"bbox":{"x1":0.0,"y1":0.0,"x2":1877.4415283203125,"y2":1030.7030029296875}}]},{"frame_index":3395,"timestamp":56.583333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8229548931121826,"bbox":{"x1":0.0,"y1":0.0,"x2":1872.173583984375,"y2":1030.13134765625}}]},{"frame_index":3400,"timestamp":56.666666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8219886422157288,"bbox":{"x1":0.0,"y1":0.0,"x2":1863.745849609375,"y2":1030.0511474609375}}]},{"frame_index":3405,"timestamp":56.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8239142298698425,"bbox":{"x1":0.0,"y1":0.0,"x2":1865.414794921875,"y2":1030.7618408203125}}]},{"frame_index":3410,"timestamp":56.833333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8109896183013916,"bbox":{"x1":0.0,"y1":0.0,"x2":1868.79248046875,"y2":1030.7132568359375}}]},{"frame_index":3415,"timestamp":56.916666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8173459768295288,"bbox":{"x1":0.0,"y1":0.0,"x2":1873.0828857421875,"y2":1030.31787109375}}]},{"frame_index":3420,"timestamp":57.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8222931027412415,"bbox":{"x1":0.0,"y1":0.0,"x2":1871.95751953125,"y2":1030.4561767578125}}]},{"frame_index":3425,"timestamp":57.083333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8149122595787048,"bbox":{"x1":0.0,"y1":0.0,"x2":1872.0164794921875,"y2":1030.54736328125}}]},{"frame_index":3430,"timestamp":57.166666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8153710961341858,"bbox":{"x1":0.0,"y1":0.0,"x2":1872.406494140625,"y2":1030.55908203125}}]},{"frame_index":3435,"timestamp":57.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8236874341964722,"bbox":{"x1":0.0,"y1":0.0,"x2":1872.5244140625,"y2":1030.5025634765625}}]},{"frame_index":3445,"timestamp":57.416666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.5125706195831299,"bbox":{"x1":0.0,"y1":0.0,"x2":1916.7607421875,"y2":1025.063232421875}}]},{"frame_index":3505,"timestamp":58.416666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8147547841072083,"bbox":{"x1":0.1336669921875,"y1":0.0,"x2":1918.497802734375,"y2":1028.475341796875}}]},{"frame_index":3535,"timestamp":58.916666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.721244215965271,"bbox":{"x1":0.0,"y1":0.0,"x2":1913.2620849609375,"y2":1032.0}}]},{"frame_index":3545,"timestamp":59.083333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7477353811264038,"bbox":{"x1":0.0,"y1":0.0,"x2":1908.9935302734375,"y2":1029.311767578125}}]},{"frame_index":3555,"timestamp":59.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7610782384872437,"bbox":{"x1":0.0,"y1":0.0,"x2":1905.8778076171875,"y2":1030.27783203125}}]},{"frame_index":3560,"timestamp":59.333333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6592005491256714,"bbox":{"x1":1.28814697265625,"y1":0.0,"x2":1901.750732421875,"y2":1030.0484619140625}}]},{"frame_index":3565,"timestamp":59.416666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6636714935302734,"bbox":{"x1":1.24951171875,"y1":0.0,"x2":1902.2362060546875,"y2":1030.0531005859375}}]},{"frame_index":3570,"timestamp":59.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.657375156879425,"bbox":{"x1":1.3641357421875,"y1":0.0,"x2":1902.065185546875,"y2":1030.021728515625}}]},{"frame_index":3575,"timestamp":59.583333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6609214544296265,"bbox":{"x1":1.25518798828125,"y1":0.0,"x2":1902.267333984375,"y2":1030.0579833984375}}]},{"frame_index":3580,"timestamp":59.666666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6549272537231445,"bbox":{"x1":1.35736083984375,"y1":0.0,"x2":1902.077392578125,"y2":1030.047607421875}}]},{"frame_index":3585,"timestamp":59.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.657905101776123,"bbox":{"x1":1.2462158203125,"y1":0.0,"x2":1902.2669677734375,"y2":1030.06005859375}}]},{"frame_index":3590,"timestamp":59.833333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6360807418823242,"bbox":{"x1":1.2799072265625,"y1":0.0,"x2":1901.9996337890625,"y2":1030.0689697265625}}]},{"frame_index":3595,"timestamp":59.916666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6154565215110779,"bbox":{"x1":0.0,"y1":0.0,"x2":1896.685546875,"y2":1024.8271484375}}]},{"frame_index":3600,"timestamp":60.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.651601254940033,"bbox":{"x1":0.0,"y1":0.0,"x2":1896.4683837890625,"y2":1024.831298828125}}]},{"frame_index":3605,"timestamp":60.083333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6534392833709717,"bbox":{"x1":0.7965087890625,"y1":0.0,"x2":1901.9329833984375,"y2":1030.088134765625}}]},{"frame_index":3610,"timestamp":60.166666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6590028405189514,"bbox":{"x1":1.11602783203125,"y1":0.0,"x2":1902.0582275390625,"y2":1030.05810546875}}]},{"frame_index":3615,"timestamp":60.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8682647347450256,"bbox":{"x1":1.367431640625,"y1":0.0,"x2":1891.2681884765625,"y2":957.076416015625}}]},{"frame_index":3620,"timestamp":60.333333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9069217443466187,"bbox":{"x1":2.1932373046875,"y1":0.0,"x2":1887.16259765625,"y2":957.1578369140625}}]},{"frame_index":3625,"timestamp":60.416666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7705649137496948,"bbox":{"x1":0.0,"y1":1.262603759765625,"x2":1907.1551513671875,"y2":992.8529663085938}}]},{"frame_index":3665,"timestamp":61.083333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8192703127861023,"bbox":{"x1":0.0,"y1":0.0,"x2":1912.7186279296875,"y2":976.341064453125}}]},{"frame_index":3670,"timestamp":61.166666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8058763742446899,"bbox":{"x1":0.0,"y1":16.841583251953125,"x2":1896.1380615234375,"y2":970.5137329101562}}]},{"frame_index":3675,"timestamp":61.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8794555068016052,"bbox":{"x1":0.0,"y1":1.137542724609375,"x2":1890.2750244140625,"y2":967.5401000976562}}]},{"frame_index":3680,"timestamp":61.333333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8552058935165405,"bbox":{"x1":0.347900390625,"y1":4.269378662109375,"x2":1889.7703857421875,"y2":965.047119140625}}]},{"frame_index":3685,"timestamp":61.416666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8699417114257812,"bbox":{"x1":4.500732421875,"y1":27.50518798828125,"x2":1892.3382568359375,"y2":963.8530883789062}}]},{"frame_index":3690,"timestamp":61.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.850235104560852,"bbox":{"x1":4.244384765625,"y1":27.8961181640625,"x2":1889.5096435546875,"y2":964.8304443359375}}]},{"frame_index":3695,"timestamp":61.583333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8551662564277649,"bbox":{"x1":5.4656982421875,"y1":24.637847900390625,"x2":1891.531494140625,"y2":963.2095947265625}}]},{"frame_index":3700,"timestamp":61.666666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8432540893554688,"bbox":{"x1":33.34112548828125,"y1":31.04241943359375,"x2":1884.3994140625,"y2":967.9418334960938}}]},{"frame_index":3705,"timestamp":61.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8405011296272278,"bbox":{"x1":0.0,"y1":29.283599853515625,"x2":1889.8538818359375,"y2":965.5531005859375}}]},{"frame_index":3710,"timestamp":61.833333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8394137024879456,"bbox":{"x1":1.11895751953125,"y1":28.69281005859375,"x2":1889.721435546875,"y2":965.1412353515625}}]},{"frame_index":3715,"timestamp":61.916666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.840040385723114,"bbox":{"x1":0.097412109375,"y1":28.894134521484375,"x2":1889.463134765625,"y2":965.563720703125}}]},{"frame_index":3720,"timestamp":62.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8385117053985596,"bbox":{"x1":0.0,"y1":28.847900390625,"x2":1889.55810546875,"y2":965.36083984375}}]},{"frame_index":3725,"timestamp":62.083333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8397347331047058,"bbox":{"x1":0.0,"y1":29.456268310546875,"x2":1889.468017578125,"y2":965.50732421875}}]},{"frame_index":3730,"timestamp":62.166666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8383810520172119,"bbox":{"x1":0.0,"y1":28.865570068359375,"x2":1889.54443359375,"y2":965.3651123046875}}]},{"frame_index":3735,"timestamp":62.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8428568840026855,"bbox":{"x1":0.0,"y1":29.642852783203125,"x2":1889.40673828125,"y2":965.5248413085938}}]},{"frame_index":3785,"timestamp":63.083333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7316188812255859,"bbox":{"x1":1.22662353515625,"y1":27.094024658203125,"x2":1913.14697265625,"y2":1032.0}}]},{"frame_index":3790,"timestamp":63.166666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7228869199752808,"bbox":{"x1":1.2835693359375,"y1":31.72357177734375,"x2":1913.1866455078125,"y2":1032.0}}]},{"frame_index":3795,"timestamp":63.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7517364025115967,"bbox":{"x1":0.0,"y1":29.91925048828125,"x2":1920.0,"y2":1030.211669921875}}]},{"frame_index":3800,"timestamp":63.333333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7415486574172974,"bbox":{"x1":0.0,"y1":30.044403076171875,"x2":1920.0,"y2":1030.310791015625}}]},{"frame_index":3805,"timestamp":63.416666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7944501042366028,"bbox":{"x1":0.0,"y1":28.0169677734375,"x2":1920.0,"y2":1029.48583984375}}]},{"frame_index":3810,"timestamp":63.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7873342633247375,"bbox":{"x1":0.0,"y1":28.10174560546875,"x2":1920.0,"y2":1029.24951171875}}]},{"frame_index":3815,"timestamp":63.583333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8034025430679321,"bbox":{"x1":0.0,"y1":27.514251708984375,"x2":1920.0,"y2":1029.2891845703125}}]},{"frame_index":3820,"timestamp":63.666666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.795296311378479,"bbox":{"x1":0.0,"y1":28.0806884765625,"x2":1920.0,"y2":1029.2222900390625}}]},{"frame_index":3825,"timestamp":63.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8016393780708313,"bbox":{"x1":0.0,"y1":25.50897216796875,"x2":1920.0,"y2":1029.42626953125}}]},{"frame_index":3830,"timestamp":63.833333333333336,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.810093343257904,"bbox":{"x1":0.0,"y1":24.46527099609375,"x2":1920.0,"y2":1029.4290771484375}}]},{"frame_index":3835,"timestamp":63.916666666666664,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8081091642379761,"bbox":{"x1":0.0,"y1":25.40478515625,"x2":1920.0,"y2":1029.543212890625}}]},{"frame_index":3840,"timestamp":64.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.807255208492279,"bbox":{"x1":0.0,"y1":25.967742919921875,"x2":1920.0,"y2":1029.52197265625}}]},{"frame_index":3845,"timestamp":64.08333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8106130361557007,"bbox":{"x1":0.0,"y1":24.85455322265625,"x2":1920.0,"y2":1029.4696044921875}}]},{"frame_index":3850,"timestamp":64.16666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8076796531677246,"bbox":{"x1":0.0,"y1":26.02056884765625,"x2":1920.0,"y2":1029.29052734375}}]},{"frame_index":3855,"timestamp":64.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7987947463989258,"bbox":{"x1":0.0,"y1":26.368560791015625,"x2":1920.0,"y2":1029.410400390625}}]},{"frame_index":3860,"timestamp":64.33333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7965074181556702,"bbox":{"x1":0.0,"y1":25.386749267578125,"x2":1920.0,"y2":1029.5179443359375}}]},{"frame_index":3865,"timestamp":64.41666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8008788228034973,"bbox":{"x1":0.0,"y1":26.464874267578125,"x2":1920.0,"y2":1029.53759765625}}]},{"frame_index":3870,"timestamp":64.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.791594922542572,"bbox":{"x1":0.8748779296875,"y1":13.41229248046875,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3875,"timestamp":64.58333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7935997247695923,"bbox":{"x1":0.8441162109375,"y1":12.8287353515625,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3880,"timestamp":64.66666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7931258082389832,"bbox":{"x1":0.0,"y1":27.465911865234375,"x2":1920.0,"y2":1029.3162841796875}}]},{"frame_index":3885,"timestamp":64.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7858570218086243,"bbox":{"x1":0.83184814453125,"y1":13.480865478515625,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3890,"timestamp":64.83333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7896860837936401,"bbox":{"x1":0.82855224609375,"y1":12.91571044921875,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3895,"timestamp":64.91666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8525357246398926,"bbox":{"x1":0.0,"y1":114.23977661132812,"x2":1913.83642578125,"y2":1032.0}}]},{"frame_index":3900,"timestamp":65.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.84839928150177,"bbox":{"x1":0.0,"y1":15.318878173828125,"x2":1920.0,"y2":1026.3001708984375}}]},{"frame_index":3905,"timestamp":65.08333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8525847792625427,"bbox":{"x1":1.7713623046875,"y1":25.974517822265625,"x2":1914.1981201171875,"y2":1032.0}}]},{"frame_index":3910,"timestamp":65.16666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7821947932243347,"bbox":{"x1":6.315673828125,"y1":51.92816162109375,"x2":1911.646728515625,"y2":1032.0}}]},{"frame_index":3915,"timestamp":65.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6241342425346375,"bbox":{"x1":3.6009521484375,"y1":65.08282470703125,"x2":1914.0933837890625,"y2":1032.0}}]},{"frame_index":3920,"timestamp":65.33333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6151424646377563,"bbox":{"x1":3.62109375,"y1":65.6531982421875,"x2":1913.8480224609375,"y2":1032.0}}]},{"frame_index":3925,"timestamp":65.41666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6781408786773682,"bbox":{"x1":4.185791015625,"y1":66.45309448242188,"x2":1914.39453125,"y2":1032.0}}]},{"frame_index":3930,"timestamp":65.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6939175128936768,"bbox":{"x1":0.90399169921875,"y1":50.93499755859375,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3935,"timestamp":65.58333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.691602349281311,"bbox":{"x1":0.87506103515625,"y1":48.334625244140625,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3940,"timestamp":65.66666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6948019862174988,"bbox":{"x1":0.86920166015625,"y1":48.55975341796875,"x2":1920.0,"y2":1032.0}}]},{"frame_index":3945,"timestamp":65.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6926807761192322,"bbox":{"x1":3.79742431640625,"y1":60.672821044921875,"x2":1914.262939453125,"y2":1032.0}}]},{"frame_index":3950,"timestamp":65.83333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.676337718963623,"bbox":{"x1":2.8018798828125,"y1":61.04571533203125,"x2":1914.263427734375,"y2":1032.0}}]},{"frame_index":3955,"timestamp":65.91666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6303312182426453,"bbox":{"x1":3.4449462890625,"y1":64.18569946289062,"x2":1914.191162109375,"y2":1032.0}}]},{"frame_index":3960,"timestamp":66.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6453253626823425,"bbox":{"x1":3.5401611328125,"y1":62.604766845703125,"x2":1914.1513671875,"y2":1032.0}}]},{"frame_index":3965,"timestamp":66.08333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6418145298957825,"bbox":{"x1":3.91571044921875,"y1":63.779205322265625,"x2":1913.997802734375,"y2":1032.0}}]},{"frame_index":3970,"timestamp":66.16666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6426342129707336,"bbox":{"x1":3.87762451171875,"y1":64.56216430664062,"x2":1914.06640625,"y2":1032.0}}]},{"frame_index":3975,"timestamp":66.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.6428643465042114,"bbox":{"x1":3.88037109375,"y1":64.43984985351562,"x2":1914.0648193359375,"y2":1032.0}}]},{"frame_index":3990,"timestamp":66.5,"detections":[{"id":0,"class_id":42,"class_name":"yinliaoping","confidence":0.6238634586334229,"bbox":{"x1":815.6189575195312,"y1":484.4576110839844,"x2":1104.2509765625,"y2":660.5795288085938}}]},{"frame_index":4030,"timestamp":67.16666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9345030784606934,"bbox":{"x1":1.1817626953125,"y1":148.78115844726562,"x2":1915.0147705078125,"y2":1032.0}}]},{"frame_index":4035,"timestamp":67.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9331240653991699,"bbox":{"x1":2.6971435546875,"y1":13.746368408203125,"x2":1919.326171875,"y2":1032.0}}]},{"frame_index":4040,"timestamp":67.33333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.934762179851532,"bbox":{"x1":4.729248046875,"y1":67.46749877929688,"x2":1918.8826904296875,"y2":1032.0}}]},{"frame_index":4045,"timestamp":67.41666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9324964284896851,"bbox":{"x1":10.4674072265625,"y1":79.83975219726562,"x2":1918.67724609375,"y2":1032.0}}]},{"frame_index":4050,"timestamp":67.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9288791418075562,"bbox":{"x1":16.0103759765625,"y1":24.0831298828125,"x2":1919.2950439453125,"y2":1032.0}}]},{"frame_index":4055,"timestamp":67.58333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9248913526535034,"bbox":{"x1":13.647216796875,"y1":25.543212890625,"x2":1919.4510498046875,"y2":1032.0}}]},{"frame_index":4060,"timestamp":67.66666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9263918399810791,"bbox":{"x1":15.261474609375,"y1":23.12713623046875,"x2":1919.46826171875,"y2":1032.0}}]},{"frame_index":4065,"timestamp":67.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9257319569587708,"bbox":{"x1":17.11138916015625,"y1":11.458831787109375,"x2":1919.526123046875,"y2":1032.0}}]},{"frame_index":4070,"timestamp":67.83333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9244797229766846,"bbox":{"x1":17.042724609375,"y1":11.95001220703125,"x2":1919.458740234375,"y2":1032.0}}]},{"frame_index":4075,"timestamp":67.91666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9270293712615967,"bbox":{"x1":18.44329833984375,"y1":11.46734619140625,"x2":1919.480224609375,"y2":1032.0}}]},{"frame_index":4080,"timestamp":68.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8810193538665771,"bbox":{"x1":61.5904541015625,"y1":24.238311767578125,"x2":1915.988525390625,"y2":1032.0}}]},{"frame_index":4085,"timestamp":68.08333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9348397850990295,"bbox":{"x1":16.40936279296875,"y1":97.05990600585938,"x2":1920.0,"y2":1032.0}}]},{"frame_index":4090,"timestamp":68.16666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8969718217849731,"bbox":{"x1":1.4483642578125,"y1":0.0,"x2":1916.056640625,"y2":1032.0}}]},{"frame_index":4095,"timestamp":68.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.880523681640625,"bbox":{"x1":0.0,"y1":1.943389892578125,"x2":1919.466796875,"y2":1032.0}}]},{"frame_index":4100,"timestamp":68.33333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9365137219429016,"bbox":{"x1":0.0,"y1":1.516571044921875,"x2":1920.0,"y2":1029.9705810546875}}]},{"frame_index":4105,"timestamp":68.41666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9307888746261597,"bbox":{"x1":0.0,"y1":0.0,"x2":1916.8897705078125,"y2":1022.4307250976562}}]},{"frame_index":4110,"timestamp":68.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9344958662986755,"bbox":{"x1":0.0,"y1":0.0,"x2":1917.06689453125,"y2":1022.5512084960938}}]},{"frame_index":4115,"timestamp":68.58333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.913480281829834,"bbox":{"x1":0.0,"y1":0.0,"x2":1918.443115234375,"y2":1022.59521484375}}]},{"frame_index":4120,"timestamp":68.66666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9233821034431458,"bbox":{"x1":0.0,"y1":0.31915283203125,"x2":1918.255615234375,"y2":1022.38330078125}}]},{"frame_index":4125,"timestamp":68.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9255955815315247,"bbox":{"x1":0.0,"y1":0.0,"x2":1918.3084716796875,"y2":1022.968994140625}}]},{"frame_index":4130,"timestamp":68.83333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9260923862457275,"bbox":{"x1":0.0,"y1":0.0,"x2":1917.15576171875,"y2":1022.9351806640625}}]},{"frame_index":4135,"timestamp":68.91666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9247658252716064,"bbox":{"x1":0.0,"y1":0.005950927734375,"x2":1918.4527587890625,"y2":1022.4012451171875}}]},{"frame_index":4140,"timestamp":69.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.933266818523407,"bbox":{"x1":0.0,"y1":0.0,"x2":1917.7734375,"y2":1022.1102905273438}}]},{"frame_index":4145,"timestamp":69.08333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9352698922157288,"bbox":{"x1":0.0,"y1":0.0,"x2":1918.4117431640625,"y2":1022.6048583984375}}]},{"frame_index":4150,"timestamp":69.16666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9231610894203186,"bbox":{"x1":0.0,"y1":0.415557861328125,"x2":1915.424560546875,"y2":1021.4912109375}}]},{"frame_index":4155,"timestamp":69.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9379516243934631,"bbox":{"x1":0.0,"y1":3.615325927734375,"x2":1918.85009765625,"y2":1023.296630859375}}]},{"frame_index":4160,"timestamp":69.33333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9462383985519409,"bbox":{"x1":0.0,"y1":0.0,"x2":1920.0,"y2":1010.5972900390625}}]},{"frame_index":4165,"timestamp":69.41666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8104468584060669,"bbox":{"x1":0.0,"y1":25.719635009765625,"x2":1912.869140625,"y2":1032.0}}]},{"frame_index":4170,"timestamp":69.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8012308478355408,"bbox":{"x1":0.0,"y1":29.96429443359375,"x2":1912.95068359375,"y2":1032.0}}]},{"frame_index":4175,"timestamp":69.58333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8809801936149597,"bbox":{"x1":0.8529052734375,"y1":14.0196533203125,"x2":1912.4879150390625,"y2":1019.6365356445312}}]},{"frame_index":4180,"timestamp":69.66666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8305595517158508,"bbox":{"x1":0.37078857421875,"y1":19.676239013671875,"x2":1912.34716796875,"y2":1017.78857421875}}]},{"frame_index":4185,"timestamp":69.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9400997757911682,"bbox":{"x1":0.0,"y1":0.0,"x2":1909.1004638671875,"y2":1032.0}}]},{"frame_index":4190,"timestamp":69.83333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8745319247245789,"bbox":{"x1":7.50201416015625,"y1":44.045562744140625,"x2":1920.0,"y2":1004.11328125}}]},{"frame_index":4195,"timestamp":69.91666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8944315910339355,"bbox":{"x1":1.79754638671875,"y1":0.0,"x2":1920.0,"y2":1032.0}}]},{"frame_index":4200,"timestamp":70.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9078062176704407,"bbox":{"x1":20.1632080078125,"y1":19.467315673828125,"x2":1919.8011474609375,"y2":1032.0}}]},{"frame_index":4205,"timestamp":70.08333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9268561601638794,"bbox":{"x1":12.30853271484375,"y1":50.93536376953125,"x2":1919.4415283203125,"y2":1032.0}}]},{"frame_index":4210,"timestamp":70.16666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9266492128372192,"bbox":{"x1":14.5030517578125,"y1":26.2752685546875,"x2":1919.4580078125,"y2":1032.0}}]},{"frame_index":4215,"timestamp":70.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9262271523475647,"bbox":{"x1":14.61090087890625,"y1":52.695465087890625,"x2":1919.485595703125,"y2":1032.0}}]},{"frame_index":4220,"timestamp":70.33333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9260694980621338,"bbox":{"x1":13.20684814453125,"y1":74.37615966796875,"x2":1919.443603515625,"y2":1032.0}}]},{"frame_index":4225,"timestamp":70.41666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9261268377304077,"bbox":{"x1":13.1502685546875,"y1":64.84561157226562,"x2":1919.5316162109375,"y2":1032.0}}]},{"frame_index":4230,"timestamp":70.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9278452396392822,"bbox":{"x1":14.429443359375,"y1":61.112274169921875,"x2":1919.5513916015625,"y2":1032.0}}]},{"frame_index":4235,"timestamp":70.58333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9273412823677063,"bbox":{"x1":15.246826171875,"y1":52.795257568359375,"x2":1919.5732421875,"y2":1032.0}}]},{"frame_index":4240,"timestamp":70.66666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9278918504714966,"bbox":{"x1":14.76837158203125,"y1":57.8031005859375,"x2":1919.541748046875,"y2":1032.0}}]},{"frame_index":4245,"timestamp":70.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9271989464759827,"bbox":{"x1":15.1878662109375,"y1":52.460174560546875,"x2":1919.564697265625,"y2":1032.0}}]},{"frame_index":4265,"timestamp":71.08333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.7481805682182312,"bbox":{"x1":3.17193603515625,"y1":0.0,"x2":1916.481689453125,"y2":1032.0}}]},{"frame_index":4270,"timestamp":71.16666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.929451048374176,"bbox":{"x1":0.0,"y1":0.6427001953125,"x2":1919.6473388671875,"y2":1032.0}}]},{"frame_index":4275,"timestamp":71.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8686123490333557,"bbox":{"x1":1.12445068359375,"y1":6.154998779296875,"x2":1915.2366943359375,"y2":1032.0}}]},{"frame_index":4280,"timestamp":71.33333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9297422766685486,"bbox":{"x1":0.37261962890625,"y1":6.837158203125,"x2":1920.0,"y2":1032.0}}]},{"frame_index":4285,"timestamp":71.41666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8853569030761719,"bbox":{"x1":0.17742919921875,"y1":0.0,"x2":1919.894775390625,"y2":1032.0}}]},{"frame_index":4290,"timestamp":71.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8990254998207092,"bbox":{"x1":0.6536865234375,"y1":6.79705810546875,"x2":1920.0,"y2":1032.0}}]},{"frame_index":4295,"timestamp":71.58333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9215096235275269,"bbox":{"x1":0.0,"y1":3.988128662109375,"x2":1918.1561279296875,"y2":1032.0}}]},{"frame_index":4300,"timestamp":71.66666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9079985618591309,"bbox":{"x1":9.759521484375,"y1":5.19635009765625,"x2":1912.4088134765625,"y2":1032.0}}]},{"frame_index":4305,"timestamp":71.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8991355299949646,"bbox":{"x1":9.83917236328125,"y1":5.43804931640625,"x2":1912.038818359375,"y2":1032.0}}]},{"frame_index":4310,"timestamp":71.83333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9025614261627197,"bbox":{"x1":10.0931396484375,"y1":5.88372802734375,"x2":1911.90966796875,"y2":1032.0}}]},{"frame_index":4315,"timestamp":71.91666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8964892029762268,"bbox":{"x1":0.0,"y1":0.0,"x2":1916.341552734375,"y2":1032.0}}]},{"frame_index":4320,"timestamp":72.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8896604180335999,"bbox":{"x1":0.10308837890625,"y1":7.39471435546875,"x2":1917.33984375,"y2":1032.0}}]},{"frame_index":4325,"timestamp":72.08333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8837785124778748,"bbox":{"x1":6.084228515625,"y1":0.0,"x2":1913.5440673828125,"y2":1031.770263671875}}]},{"frame_index":4330,"timestamp":72.16666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8295769095420837,"bbox":{"x1":5.4481201171875,"y1":0.0,"x2":1913.9619140625,"y2":1020.384521484375}}]},{"frame_index":4335,"timestamp":72.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8687893748283386,"bbox":{"x1":6.4910888671875,"y1":0.0,"x2":1912.4404296875,"y2":1024.216552734375}}]},{"frame_index":4340,"timestamp":72.33333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8771961331367493,"bbox":{"x1":5.85040283203125,"y1":0.0,"x2":1912.470703125,"y2":1023.8265380859375}}]},{"frame_index":4345,"timestamp":72.41666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8726983070373535,"bbox":{"x1":6.2750244140625,"y1":0.0,"x2":1912.65673828125,"y2":1024.0303955078125}}]},{"frame_index":4350,"timestamp":72.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8715552091598511,"bbox":{"x1":6.16351318359375,"y1":0.0,"x2":1912.616455078125,"y2":1023.991455078125}}]},{"frame_index":4355,"timestamp":72.58333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.874548614025116,"bbox":{"x1":6.651123046875,"y1":0.0,"x2":1912.65966796875,"y2":1024.2086181640625}}]},{"frame_index":4360,"timestamp":72.66666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8748490214347839,"bbox":{"x1":5.96942138671875,"y1":0.0,"x2":1912.579833984375,"y2":1024.268310546875}}]},{"frame_index":4365,"timestamp":72.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8585094809532166,"bbox":{"x1":6.968994140625,"y1":0.0,"x2":1912.658935546875,"y2":1024.09375}}]},{"frame_index":4370,"timestamp":72.83333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8578677177429199,"bbox":{"x1":7.02685546875,"y1":0.0,"x2":1912.6014404296875,"y2":1024.0989990234375}}]},{"frame_index":4375,"timestamp":72.91666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8578813076019287,"bbox":{"x1":7.32696533203125,"y1":0.0,"x2":1912.6259765625,"y2":1023.9739379882812}}]},{"frame_index":4380,"timestamp":73.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8579010367393494,"bbox":{"x1":6.9451904296875,"y1":0.0,"x2":1912.61279296875,"y2":1024.06884765625}}]},{"frame_index":4385,"timestamp":73.08333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8600947260856628,"bbox":{"x1":7.477294921875,"y1":0.0,"x2":1912.6226806640625,"y2":1023.9818115234375}}]},{"frame_index":4390,"timestamp":73.16666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8421689867973328,"bbox":{"x1":7.10577392578125,"y1":0.0,"x2":1912.892578125,"y2":1023.8373413085938}}]},{"frame_index":4395,"timestamp":73.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8536099791526794,"bbox":{"x1":6.9964599609375,"y1":0.0,"x2":1913.0079345703125,"y2":1023.7064208984375}}]},{"frame_index":4400,"timestamp":73.33333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8483249545097351,"bbox":{"x1":7.40679931640625,"y1":0.0,"x2":1913.083251953125,"y2":1023.8031005859375}}]},{"frame_index":4405,"timestamp":73.41666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8397270441055298,"bbox":{"x1":8.6422119140625,"y1":0.0,"x2":1913.2423095703125,"y2":1023.6553955078125}}]},{"frame_index":4410,"timestamp":73.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8570218682289124,"bbox":{"x1":7.1260986328125,"y1":0.0,"x2":1913.3001708984375,"y2":1023.9703369140625}}]},{"frame_index":4415,"timestamp":73.58333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.85221266746521,"bbox":{"x1":8.0958251953125,"y1":0.0,"x2":1913.0906982421875,"y2":1023.76025390625}}]},{"frame_index":4420,"timestamp":73.66666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8521010875701904,"bbox":{"x1":7.84698486328125,"y1":0.0,"x2":1913.0570068359375,"y2":1023.905517578125}}]},{"frame_index":4425,"timestamp":73.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8522366285324097,"bbox":{"x1":8.0306396484375,"y1":0.0,"x2":1913.089599609375,"y2":1023.7838745117188}}]},{"frame_index":4430,"timestamp":73.83333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8507835268974304,"bbox":{"x1":7.3179931640625,"y1":0.0,"x2":1913.0745849609375,"y2":1023.8816528320312}}]},{"frame_index":4435,"timestamp":73.91666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8586637377738953,"bbox":{"x1":7.93121337890625,"y1":0.0,"x2":1912.955078125,"y2":1023.83642578125}}]},{"frame_index":4440,"timestamp":74.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8587003946304321,"bbox":{"x1":7.21435546875,"y1":0.0,"x2":1913.015625,"y2":1023.968017578125}}]},{"frame_index":4445,"timestamp":74.08333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8632981777191162,"bbox":{"x1":8.1309814453125,"y1":0.0,"x2":1913.0745849609375,"y2":1023.8519897460938}}]},{"frame_index":4450,"timestamp":74.16666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8734123110771179,"bbox":{"x1":6.17578125,"y1":0.0,"x2":1912.661865234375,"y2":1024.607666015625}}]},{"frame_index":4455,"timestamp":74.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8755574226379395,"bbox":{"x1":6.57421875,"y1":0.0,"x2":1912.6710205078125,"y2":1024.2506103515625}}]},{"frame_index":4460,"timestamp":74.33333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8677103519439697,"bbox":{"x1":6.64984130859375,"y1":0.0,"x2":1912.52490234375,"y2":1024.800537109375}}]},{"frame_index":4465,"timestamp":74.41666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8711020350456238,"bbox":{"x1":7.06146240234375,"y1":0.0,"x2":1912.5845947265625,"y2":1024.578857421875}}]},{"frame_index":4470,"timestamp":74.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8678421378135681,"bbox":{"x1":6.65771484375,"y1":0.0,"x2":1912.537353515625,"y2":1024.771728515625}}]},{"frame_index":4475,"timestamp":74.58333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8611941337585449,"bbox":{"x1":6.0897216796875,"y1":0.0,"x2":1912.546875,"y2":1025.013671875}}]},{"frame_index":4480,"timestamp":74.66666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8664714097976685,"bbox":{"x1":5.95166015625,"y1":0.0,"x2":1912.5303955078125,"y2":1024.846923828125}}]},{"frame_index":4485,"timestamp":74.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.868759036064148,"bbox":{"x1":6.94775390625,"y1":0.0,"x2":1912.5076904296875,"y2":1024.814697265625}}]},{"frame_index":4490,"timestamp":74.83333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8682402968406677,"bbox":{"x1":6.81866455078125,"y1":0.0,"x2":1912.4776611328125,"y2":1025.557861328125}}]},{"frame_index":4495,"timestamp":74.91666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8569982051849365,"bbox":{"x1":7.3751220703125,"y1":0.0,"x2":1912.694091796875,"y2":1024.22998046875}}]},{"frame_index":4500,"timestamp":75.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8692561388015747,"bbox":{"x1":3.0677490234375,"y1":0.0,"x2":1912.514404296875,"y2":1026.708740234375}}]},{"frame_index":4505,"timestamp":75.08333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.875799834728241,"bbox":{"x1":9.1849365234375,"y1":0.0,"x2":1912.3853759765625,"y2":1027.98583984375}}]},{"frame_index":4510,"timestamp":75.16666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9056055545806885,"bbox":{"x1":9.47369384765625,"y1":0.0,"x2":1911.951171875,"y2":1028.565673828125}}]},{"frame_index":4515,"timestamp":75.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8645915389060974,"bbox":{"x1":6.8067626953125,"y1":0.008880615234375,"x2":1912.726318359375,"y2":1026.4256591796875}}]},{"frame_index":4520,"timestamp":75.33333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8753236532211304,"bbox":{"x1":5.5880126953125,"y1":0.0,"x2":1912.976806640625,"y2":1025.4622802734375}}]},{"frame_index":4525,"timestamp":75.41666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.888766348361969,"bbox":{"x1":4.7677001953125,"y1":0.0,"x2":1912.8687744140625,"y2":1025.9140625}}]},{"frame_index":4530,"timestamp":75.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8906959295272827,"bbox":{"x1":5.10443115234375,"y1":0.0,"x2":1912.799560546875,"y2":1025.016845703125}}]},{"frame_index":4535,"timestamp":75.58333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8897015452384949,"bbox":{"x1":5.082275390625,"y1":0.0,"x2":1912.7347412109375,"y2":1024.904052734375}}]},{"frame_index":4540,"timestamp":75.66666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8880183696746826,"bbox":{"x1":5.152587890625,"y1":0.0,"x2":1912.8310546875,"y2":1025.93310546875}}]},{"frame_index":4545,"timestamp":75.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8943769335746765,"bbox":{"x1":6.12982177734375,"y1":0.0,"x2":1912.597900390625,"y2":1025.8399658203125}}]},{"frame_index":4550,"timestamp":75.83333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.890374481678009,"bbox":{"x1":5.34100341796875,"y1":0.0,"x2":1912.769287109375,"y2":1025.6212158203125}}]},{"frame_index":4555,"timestamp":75.91666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8948623538017273,"bbox":{"x1":6.1805419921875,"y1":0.0,"x2":1912.5721435546875,"y2":1025.8076171875}}]},{"frame_index":4560,"timestamp":76.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8940755724906921,"bbox":{"x1":5.6451416015625,"y1":0.0,"x2":1912.59521484375,"y2":1025.8974609375}}]},{"frame_index":4565,"timestamp":76.08333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8928863406181335,"bbox":{"x1":6.1278076171875,"y1":0.0,"x2":1912.689697265625,"y2":1025.80615234375}}]},{"frame_index":4570,"timestamp":76.16666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8930193185806274,"bbox":{"x1":5.54791259765625,"y1":0.0,"x2":1912.642822265625,"y2":1025.798095703125}}]},{"frame_index":4575,"timestamp":76.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8932421207427979,"bbox":{"x1":6.2947998046875,"y1":0.0,"x2":1912.620849609375,"y2":1025.71826171875}}]},{"frame_index":4580,"timestamp":76.33333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8933025002479553,"bbox":{"x1":5.5968017578125,"y1":0.0,"x2":1912.65380859375,"y2":1025.7138671875}}]},{"frame_index":4585,"timestamp":76.41666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9043026566505432,"bbox":{"x1":5.001708984375,"y1":0.0,"x2":1913.567138671875,"y2":1024.9034423828125}}]},{"frame_index":4590,"timestamp":76.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9054251909255981,"bbox":{"x1":6.12249755859375,"y1":0.0,"x2":1914.155029296875,"y2":1024.004638671875}}]},{"frame_index":4595,"timestamp":76.58333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9060575366020203,"bbox":{"x1":6.72711181640625,"y1":0.0,"x2":1914.1182861328125,"y2":1024.023681640625}}]},{"frame_index":4600,"timestamp":76.66666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9080296158790588,"bbox":{"x1":5.7242431640625,"y1":0.0,"x2":1914.1343994140625,"y2":1024.23583984375}}]},{"frame_index":4605,"timestamp":76.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9025879502296448,"bbox":{"x1":8.18280029296875,"y1":0.0,"x2":1914.125244140625,"y2":1023.1900634765625}}]},{"frame_index":4610,"timestamp":76.83333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9099730253219604,"bbox":{"x1":6.97027587890625,"y1":0.0,"x2":1914.192626953125,"y2":1023.1600341796875}}]},{"frame_index":4615,"timestamp":76.91666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.919259786605835,"bbox":{"x1":6.55059814453125,"y1":0.0,"x2":1913.78076171875,"y2":1022.965087890625}}]},{"frame_index":4620,"timestamp":77.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9034754633903503,"bbox":{"x1":8.385498046875,"y1":0.0,"x2":1914.1343994140625,"y2":1022.94384765625}}]},{"frame_index":4625,"timestamp":77.08333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9197561144828796,"bbox":{"x1":5.1925048828125,"y1":0.0,"x2":1913.2320556640625,"y2":1023.8626098632812}}]},{"frame_index":4630,"timestamp":77.16666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9209172129631042,"bbox":{"x1":1.682373046875,"y1":0.0,"x2":1912.9859619140625,"y2":1024.80810546875}}]},{"frame_index":4635,"timestamp":77.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9304006099700928,"bbox":{"x1":1.8892822265625,"y1":0.0,"x2":1911.2266845703125,"y2":1024.7664794921875}}]},{"frame_index":4640,"timestamp":77.33333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9296231865882874,"bbox":{"x1":2.0419921875,"y1":0.0,"x2":1910.96044921875,"y2":1024.822509765625}}]},{"frame_index":4645,"timestamp":77.41666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.929573118686676,"bbox":{"x1":2.677734375,"y1":0.0,"x2":1910.9381103515625,"y2":1024.8033447265625}}]},{"frame_index":4650,"timestamp":77.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9226561784744263,"bbox":{"x1":1.6549072265625,"y1":0.0,"x2":1912.1678466796875,"y2":1024.848388671875}}]},{"frame_index":4655,"timestamp":77.58333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9212821125984192,"bbox":{"x1":3.63226318359375,"y1":0.0,"x2":1912.41455078125,"y2":1024.746337890625}}]},{"frame_index":4660,"timestamp":77.66666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.912837028503418,"bbox":{"x1":3.4039306640625,"y1":0.0,"x2":1913.052978515625,"y2":1024.2484130859375}}]},{"frame_index":4665,"timestamp":77.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9049463272094727,"bbox":{"x1":5.54736328125,"y1":0.0,"x2":1913.468994140625,"y2":1024.9442138671875}}]},{"frame_index":4670,"timestamp":77.83333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9076296091079712,"bbox":{"x1":0.0,"y1":2.71563720703125,"x2":1918.810791015625,"y2":1018.2257080078125}}]},{"frame_index":4675,"timestamp":77.91666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.910332977771759,"bbox":{"x1":0.0,"y1":0.890899658203125,"x2":1918.6351318359375,"y2":1017.102294921875}}]},{"frame_index":4680,"timestamp":78.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9147343635559082,"bbox":{"x1":0.0,"y1":0.57659912109375,"x2":1919.3302001953125,"y2":1016.2481689453125}}]},{"frame_index":4685,"timestamp":78.08333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9118819236755371,"bbox":{"x1":0.0,"y1":0.858673095703125,"x2":1919.228515625,"y2":1015.0714111328125}}]},{"frame_index":4690,"timestamp":78.16666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.911864161491394,"bbox":{"x1":0.0,"y1":0.88037109375,"x2":1919.1251220703125,"y2":1014.63037109375}}]},{"frame_index":4695,"timestamp":78.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.9058647155761719,"bbox":{"x1":0.0,"y1":0.4727783203125,"x2":1913.3411865234375,"y2":1012.2322998046875}}]},{"frame_index":4700,"timestamp":78.33333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8911678791046143,"bbox":{"x1":7.4512939453125,"y1":0.0,"x2":1914.1292724609375,"y2":1024.5162353515625}}]},{"frame_index":4705,"timestamp":78.41666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8860142230987549,"bbox":{"x1":8.4532470703125,"y1":0.0,"x2":1914.223388671875,"y2":1025.370361328125}}]},{"frame_index":4710,"timestamp":78.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8875085115432739,"bbox":{"x1":8.17034912109375,"y1":0.0,"x2":1913.892578125,"y2":1030.322509765625}}]},{"frame_index":4715,"timestamp":78.58333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8866975903511047,"bbox":{"x1":8.7359619140625,"y1":0.0,"x2":1914.14697265625,"y2":1028.57470703125}}]},{"frame_index":4720,"timestamp":78.66666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8855283260345459,"bbox":{"x1":9.17889404296875,"y1":0.0,"x2":1913.9403076171875,"y2":1030.2056884765625}}]},{"frame_index":4725,"timestamp":78.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8828374743461609,"bbox":{"x1":10.2425537109375,"y1":0.0,"x2":1913.989990234375,"y2":1030.52490234375}}]},{"frame_index":4730,"timestamp":78.83333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8833405375480652,"bbox":{"x1":9.44586181640625,"y1":0.0,"x2":1913.971435546875,"y2":1030.593017578125}}]},{"frame_index":4735,"timestamp":78.91666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8831409811973572,"bbox":{"x1":10.09259033203125,"y1":0.0,"x2":1913.9688720703125,"y2":1030.626220703125}}]},{"frame_index":4740,"timestamp":79.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8841246962547302,"bbox":{"x1":8.54827880859375,"y1":0.0,"x2":1913.969482421875,"y2":1030.6451416015625}}]},{"frame_index":4745,"timestamp":79.08333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8804545402526855,"bbox":{"x1":7.05615234375,"y1":0.0,"x2":1913.2705078125,"y2":1031.5965576171875}}]},{"frame_index":4750,"timestamp":79.16666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.864289402961731,"bbox":{"x1":3.3980712890625,"y1":0.0,"x2":1912.584228515625,"y2":1032.0}}]},{"frame_index":4755,"timestamp":79.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8705140948295593,"bbox":{"x1":8.5283203125,"y1":0.0,"x2":1912.5736083984375,"y2":1031.94873046875}}]},{"frame_index":4760,"timestamp":79.33333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8658024072647095,"bbox":{"x1":6.995361328125,"y1":0.0,"x2":1912.7523193359375,"y2":1031.9619140625}}]},{"frame_index":4765,"timestamp":79.41666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8602603077888489,"bbox":{"x1":7.85394287109375,"y1":0.0,"x2":1912.8218994140625,"y2":1032.0}}]},{"frame_index":4770,"timestamp":79.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8636170625686646,"bbox":{"x1":6.54913330078125,"y1":0.0,"x2":1912.9259033203125,"y2":1031.3642578125}}]},{"frame_index":4775,"timestamp":79.58333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8793522715568542,"bbox":{"x1":6.44512939453125,"y1":0.0,"x2":1913.072998046875,"y2":1031.22607421875}}]},{"frame_index":4780,"timestamp":79.66666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8811335563659668,"bbox":{"x1":6.33270263671875,"y1":0.0,"x2":1913.05126953125,"y2":1031.2642822265625}}]},{"frame_index":4785,"timestamp":79.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8801127672195435,"bbox":{"x1":6.66064453125,"y1":0.0,"x2":1913.00732421875,"y2":1031.2783203125}}]},{"frame_index":4790,"timestamp":79.83333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8786888718605042,"bbox":{"x1":6.264404296875,"y1":0.0,"x2":1913.0987548828125,"y2":1031.29638671875}}]},{"frame_index":4795,"timestamp":79.91666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8804236650466919,"bbox":{"x1":6.97503662109375,"y1":0.0,"x2":1912.97314453125,"y2":1031.2099609375}}]},{"frame_index":4800,"timestamp":80.0,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8792811036109924,"bbox":{"x1":6.15252685546875,"y1":0.0,"x2":1913.0855712890625,"y2":1031.2939453125}}]},{"frame_index":4805,"timestamp":80.08333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8803883790969849,"bbox":{"x1":6.951416015625,"y1":0.0,"x2":1912.97607421875,"y2":1031.2244873046875}}]},{"frame_index":4810,"timestamp":80.16666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8788228034973145,"bbox":{"x1":6.2406005859375,"y1":0.0,"x2":1913.09619140625,"y2":1031.289306640625}}]},{"frame_index":4815,"timestamp":80.25,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.880509078502655,"bbox":{"x1":6.95361328125,"y1":0.0,"x2":1912.9932861328125,"y2":1031.18798828125}}]},{"frame_index":4820,"timestamp":80.33333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8790926337242126,"bbox":{"x1":6.1629638671875,"y1":0.0,"x2":1913.083740234375,"y2":1031.3046875}}]},{"frame_index":4825,"timestamp":80.41666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8805045485496521,"bbox":{"x1":6.92578125,"y1":0.0,"x2":1912.962158203125,"y2":1031.230712890625}}]},{"frame_index":4830,"timestamp":80.5,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8791044354438782,"bbox":{"x1":6.19464111328125,"y1":0.0,"x2":1913.100341796875,"y2":1031.29248046875}}]},{"frame_index":4835,"timestamp":80.58333333333333,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8804842829704285,"bbox":{"x1":6.9400634765625,"y1":0.0,"x2":1912.9683837890625,"y2":1031.214599609375}}]},{"frame_index":4840,"timestamp":80.66666666666667,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8793931603431702,"bbox":{"x1":6.15948486328125,"y1":0.0,"x2":1913.084228515625,"y2":1031.296142578125}}]},{"frame_index":4845,"timestamp":80.75,"detections":[{"id":0,"class_id":11,"class_name":"kuaidizhidai","confidence":0.8804181218147278,"bbox":{"x1":6.9495849609375,"y1":0.0,"x2":1912.9764404296875,"y2":1031.2236328125}}]}],"summary":{"total_frames":4848,"processed_frames":662,"total_detections":662,"unique_classes":["kuaidizhidai","yinliaoping"],"video_duration":80.8,"fps":60.0},"processing_time":74.26727867126465,"original_video":"/media/uploads/videos/detection_e6444cfc734746be9bfdc04357caa7b0.mp4","detected_category":null}}
```

| 参数名                                      | 示例值                                                               | 参数类型 | 参数描述   |
| ------------------------------------------- | -------------------------------------------------------------------- | -------- | ---------- |
| code                                        | 200                                                                  | number   | -          |
| msg                                         | -                                                                    | null     | -          |
| data                                        | -                                                                    | object   | -          |
| data.success                                | true                                                                 | boolean  | -          |
| data.record_id                              | 11                                                                   | number   | -          |
| data.frame_detections                       | -                                                                    | array    | -          |
| data.frame_detections.frame_index           | 0                                                                    | number   | -          |
| data.frame_detections.timestamp             | 0                                                                    | number   | -          |
| data.frame_detections.detections            | -                                                                    | array    | -          |
| data.frame_detections.detections.id         | 0                                                                    | number   | -          |
| data.frame_detections.detections.class_id   | 11                                                                   | number   | -          |
| data.frame_detections.detections.class_name | kuaidizhidai                                                         | string   | -          |
| data.frame_detections.detections.confidence | 0.7071709632873535                                                   | number   | -          |
| data.frame_detections.detections.bbox       | -                                                                    | object   | -          |
| data.frame_detections.detections.bbox.x1    | 1.0960693359375                                                      | number   | -          |
| data.frame_detections.detections.bbox.y1    | 0                                                                    | number   | -          |
| data.frame_detections.detections.bbox.x2    | 1920                                                                 | number   | -          |
| data.frame_detections.detections.bbox.y2    | 866.7544555664062                                                    | number   | -          |
| data.summary                                | -                                                                    | object   | -          |
| data.summary.total_frames                   | 4848                                                                 | number   | -          |
| data.summary.processed_frames               | 662                                                                  | number   | -          |
| data.summary.total_detections               | 662                                                                  | number   | -          |
| data.summary.unique_classes                 | -                                                                    | array    | -          |
| data.summary.video_duration                 | 80.8                                                                 | number   | -          |
| data.summary.fps                            | 60                                                                   | number   | -          |
| data.processing_time                        | 74.26727867126465                                                    | number   | -          |
| data.original_video                         | /media/uploads/videos/detection_e6444cfc734746be9bfdc04357caa7b0.mp4 | string   | -          |
| data.detected_category                      | -                                                                    | null     | 检测分类ID |

* 失败(404)

```javascript
暂无数据
```

**Query**

## YOLO模型

> 创建人: 0120suileyan

> 更新人: 0120suileyan

> 创建时间: 2025-09-08 15:35:01

> 更新时间: 2025-09-08 15:35:01

```text
暂无描述
```

**目录Header参数**

| 参数名   | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| -------- | ------ | -------- | -------- | -------- |
| 暂无参数 |

**目录Query参数**

| 参数名   | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| -------- | ------ | -------- | -------- | -------- |
| 暂无参数 |

**目录Body参数**

| 参数名   | 示例值 | 参数类型 | 是否必填 | 参数描述 |
| -------- | ------ | -------- | -------- | -------- |
| 暂无参数 |

**目录认证信息**

> 继承父级

**Query**

### 获取模型列表

> 创建人: 0120suileyan

> 更新人: 0120suileyan

> 创建时间: 2025-09-08 15:35:01

> 更新时间: 2025-09-08 16:25:08

**获取所有YOLO模型列表**

**接口状态**

> 已完成

**接口URL**

> /yolo/models/

**请求方式**

> GET

**Content-Type**

> json

**请求Body参数**

```javascript
暂无数据
```

**认证方式**

> 继承父级

**响应示例**

* 获取成功(200)

```javascript
{"code":200,"msg":null,"data":[{"id":2,"model_exists":false,"name":"测试模型","model_path":"models/test_model.pt","confidence_threshold":0.7,"iou_threshold":0.3,"max_detections":100,"input_size":640,"is_active":false,"created_at":"2025-08-14T14:13:32.164326","updated_at":"2025-08-14T14:13:32.164326"},{"id":3,"model_exists":false,"name":"测试模型","model_path":"models/test_model.pt","confidence_threshold":0.7,"iou_threshold":0.3,"max_detections":100,"input_size":640,"is_active":false,"created_at":"2025-08-14T14:14:01.246038","updated_at":"2025-08-14T14:14:01.246038"},{"id":4,"model_exists":false,"name":"测试模型","model_path":"models/test_model.pt","confidence_threshold":0.7,"iou_threshold":0.3,"max_detections":100,"input_size":640,"is_active":false,"created_at":"2025-08-14T14:14:53.814247","updated_at":"2025-08-14T14:14:53.814247"},{"id":5,"model_exists":false,"name":"测试模型","model_path":"models/test_model.pt","confidence_threshold":0.7,"iou_threshold":0.3,"max_detections":100,"input_size":640,"is_active":false,"created_at":"2025-08-14T14:22:03.301963","updated_at":"2025-08-14T14:22:03.301963"},{"id":6,"model_exists":false,"name":"垃圾分类模型v1","model_path":"models/best.pt","confidence_threshold":0.5,"iou_threshold":0.45,"max_detections":1000,"input_size":640,"is_active":true,"created_at":"2025-08-14T14:37:12.873371","updated_at":"2025-08-14T14:37:12.873371"},{"id":7,"model_exists":false,"name":"垃圾分类模型v2","model_path":"models/yolov8n.pt","confidence_threshold":0.6,"iou_threshold":0.4,"max_detections":500,"input_size":640,"is_active":false,"created_at":"2025-08-14T14:37:12.877370","updated_at":"2025-08-14T14:37:12.877370"},{"id":8,"model_exists":false,"name":"高精度垃圾分类模型","model_path":"models/yolov8l.pt","confidence_threshold":0.7,"iou_threshold":0.5,"max_detections":100,"input_size":1280,"is_active":false,"created_at":"2025-08-14T14:37:12.880371","updated_at":"2025-08-14T14:37:12.880371"}]}
```

| 参数名                    | 示例值 | 参数类型 | 参数描述         |
| ------------------------- | ------ | -------- | ---------------- |
| code                      | -      | integer  | 响应状态码       |
| message                   | -      | string   | 响应消息         |
| data.id                   | -      | integer  | 模型ID           |
| data.name                 | -      | string   | 模型名称         |
| data.model_path           | -      | string   | 模型路径         |
| data.confidence_threshold | -      | number   | 置信度阈值       |
| data.iou_threshold        | -      | number   | IOU阈值          |
| data.max_detections       | -      | integer  | 最大检测数量     |
| data.input_size           | -      | integer  | 输入尺寸         |
| data.is_active            | -      | boolean  | 是否启用         |
| data.model_exists         | -      | boolean  | 模型文件是否存在 |
| data.created_at           | -      | string   | 创建时间         |
| data.updated_at           | -      | string   | 更新时间         |

* 失败(404)

```javascript
暂无数据
```

**Query**

### 获取模型详情

> 创建人: 0120suileyan

> 更新人: 0120suileyan

> 创建时间: 2025-09-08 15:35:01

> 更新时间: 2025-09-08 16:25:04

**获取指定模型详情**

**接口状态**

> 已完成

**接口URL**

> /yolo/models/2/

**请求方式**

> GET

**Content-Type**

> json

**请求Body参数**

```javascript
暂无数据
```

**认证方式**

> 继承父级

**响应示例**

* 获取成功(200)

```javascript
{"code":200,"msg":"获取模型详情成功","data":{"id":2,"model_exists":false,"name":"测试模型","model_path":"models/test_model.pt","confidence_threshold":0.7,"iou_threshold":0.3,"max_detections":100,"input_size":640,"is_active":false,"created_at":"2025-08-14T14:13:32.164326","updated_at":"2025-08-14T14:13:32.164326"}}
```

| 参数名                    | 示例值 | 参数类型 | 参数描述         |
| ------------------------- | ------ | -------- | ---------------- |
| code                      | -      | integer  | 响应状态码       |
| message                   | -      | string   | 响应消息         |
| data.id                   | -      | integer  | 模型ID           |
| data.name                 | -      | string   | 模型名称         |
| data.model_path           | -      | string   | 模型路径         |
| data.confidence_threshold | -      | number   | 置信度阈值       |
| data.iou_threshold        | -      | number   | IOU阈值          |
| data.max_detections       | -      | integer  | 最大检测数量     |
| data.input_size           | -      | integer  | 输入尺寸         |
| data.is_active            | -      | boolean  | 是否启用         |
| data.model_exists         | -      | boolean  | 模型文件是否存在 |
| data.created_at           | -      | string   | 创建时间         |
| data.updated_at           | -      | string   | 更新时间         |
| data                      | -      | object   | 响应数据         |

* 失败(404)

```javascript
暂无数据
```

**Query**
