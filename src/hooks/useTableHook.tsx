import React, { useEffect, useState } from 'react';
import { Draggable } from 'react-beautiful-dnd';
import { ColumnType } from 'antd/lib/table';
import { IColumnType } from '@/features/App/tools/components/TableBuilder';
import { AnyObject } from '@/types';
import { shortUuid, uuid } from '@/utils';
import { TableAttribute } from '@/features/App/tools/components/TableBuilder/components/TableBody/TableGlobalControl';

// Bảng cần được sử dụng trong mẫu phương thức và mã được sử dụng lại sẽ đóng gói Table Hook
export const useTableHook = () => {
    // Chỉ mục của mục biểu mẫu hiện được chọn
    const [currentColumn, setCurrentColumn] = useState<IColumnType>();

    // Danh sách các mục biểu mẫu
    const [tableColumns, setTableColumns] = useState<IColumnType[]>([
        {
            dataIndex: 'name',
            title: 'Họ tên',
            id: uuid(),
        },
        {
            dataIndex: 'status',
            title: 'Trạng thái',
            id: uuid(),
        },
        {
            dataIndex: 'createTime',
            title: 'Ngày tạo',
            id: uuid(),
        },
    ]);

    const onHeaderCell = (column: IColumnType) => {
        return {
            onClick: (e: any) => {
                e.stopPropagation();
                setCurrentColumn(tableColumns.find((item) => item.dataIndex === column.dataIndex));
            },
        };
    };

    const [dataSource, setDataSource] = useState<AnyObject[]>([
        {
            name: 'Nguyễn Như Ý',
            status: 'Đang hoạt động',
            createTime: new Date().valueOf(),
            id: shortUuid(),
        },
    ]);

    // Hiển thị cột, tiêu đề bảng hỗ trợ kéo
    const [tableDemoColumns, setTableDemoColumns] = useState<ColumnType<AnyObject>[]>([]);
    useEffect(() => {
        setTableDemoColumns(
            tableColumns.map((column: any, index) => {
                return {
                    ...column,
                    onHeaderCell,
                    title: (
                        <Draggable draggableId={column.dataIndex} index={index}>
                            {(provided) => (
                                <span
                                    ref={provided.innerRef}
                                    {...provided.draggableProps}
                                    {...provided.dragHandleProps}
                                >
                                    {column.title}
                                </span>
                            )}
                        </Draggable>
                    ),
                };
            })
        );
    }, [tableColumns]);

    // Thuộc tính cấu hình toàn cầu
    const [tableAttribute, setTableAttribute] = useState<TableAttribute>({
        name: 'TableComponent',
        exportName: 'TableComponent',
        extension: '.tsx',
        attribute: {},
    });

    // Thêm các lĩnh vực
    const addTableColumns = () => {
        const index = tableColumns.findIndex((item) => item.dataIndex === currentColumn?.dataIndex);
        const column = {
            title: 'Mặc định',
            dataIndex: 'default' + shortUuid(),
            id: uuid(),
        };
        tableColumns.splice(index === -1 ? tableColumns.length : index + 1, 0, column);
        setTableColumns([...tableColumns]);
        setCurrentColumn(column);
    };

    return {
        tableColumns,
        setTableColumns,
        dataSource,
        setDataSource,
        currentColumn,
        setCurrentColumn,
        tableAttribute,
        setTableAttribute,
        tableDemoColumns,
        addTableColumns,
    };
};
